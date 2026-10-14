"use server";

import { getOrganizationId } from "@/lib/auth/helpers";
import { prisma } from "@/lib/db/prisma";
import { checkRateLimit } from "@/lib/rate-limit";

const DASHBOARD_RATE_LIMIT = { limit: 30, windowMs: 60 * 1000 };

export type DashboardData = {
  user: { name: string | null };
  kpis: {
    clientCount: number;
    projectCount: number;
    taskCount: number;
    taskCompletionRate: number;
  };
  taskStats: {
    doneThisWeek: number;
    totalActive: number;
    dailyCompletions: number[];
  };
  recentActivity: {
    type: "client" | "project" | "task";
    label: string;
    detail: string;
    timestamp: Date;
  }[];
  upcomingDeadlines: {
    taskTitle: string;
    projectName: string;
    dueDate: Date;
    urgency: "high" | "medium" | "low";
  }[];
  aiAlerts: {
    text: string;
    icon: "users" | "alert" | "calendar";
    color: string;
  }[];
};

export async function getDashboardData(): Promise<DashboardData> {
  const organizationId = await getOrganizationId();

  const rlKey = `dashboard:${organizationId}`;
  const rl = await checkRateLimit(rlKey, DASHBOARD_RATE_LIMIT);
  if (!rl.allowed) {
    throw new Error("Too many requests. Please try again later.");
  }

  const now = new Date();
  const oneWeekAgo = new Date(now);
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
  const oneMonthAgo = new Date(now);
  oneMonthAgo.setDate(oneMonthAgo.getDate() - 30);

  const dayOffsets = [6, 5, 4, 3, 2, 1, 0];
  const dayRanges = dayOffsets.map((offset) => {
    const dayStart = new Date(now);
    dayStart.setDate(dayStart.getDate() - offset);
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(dayStart);
    dayEnd.setHours(23, 59, 59, 999);
    return { gte: dayStart, lte: dayEnd };
  });

  const doneTasks = await prisma.task.findMany({
    where: {
      organizationId,
      deletedAt: null,
      status: "DONE",
      updatedAt: { gte: dayRanges[0].gte, lte: dayRanges[6].lte },
    },
    select: { updatedAt: true },
  });

  const dailyCompletionCounts = dayRanges.map((range) =>
    doneTasks.filter(
      (t) => t.updatedAt >= range.gte && t.updatedAt <= range.lte
    ).length
  );

  const [
    membership,
    clientCount,
    projectCount,
    taskCount,
    doneTaskCount,
    activeTasks,
    doneThisWeek,
    recentClients,
    recentProjects,
    recentTasks,
    upcomingTasks,
    projectsWithActiveTasks,
    oldClients,
  ] = await Promise.all([
    prisma.membership.findFirst({
      where: { organizationId },
      select: { user: { select: { name: true } } },
    }),
    prisma.client.count({ where: { organizationId, deletedAt: null } }),
    prisma.project.count({ where: { organizationId, deletedAt: null } }),
    prisma.task.count({ where: { organizationId, deletedAt: null } }),
    prisma.task.count({ where: { organizationId, deletedAt: null, status: "DONE" } }),
    prisma.task.findMany({
      where: { organizationId, deletedAt: null, status: { not: "DONE" } },
      select: { id: true },
    }),
    prisma.task.count({
      where: {
        organizationId,
        deletedAt: null,
        status: "DONE",
        updatedAt: { gte: oneWeekAgo },
      },
    }),
    prisma.client.findMany({
      where: { organizationId, deletedAt: null },
      select: { id: true, name: true, createdAt: true },
      orderBy: { createdAt: "desc" },
      take: 3,
    }),
    prisma.project.findMany({
      where: { organizationId, deletedAt: null },
      select: { id: true, name: true, createdAt: true },
      orderBy: { createdAt: "desc" },
      take: 3,
    }),
    prisma.task.findMany({
      where: { organizationId, deletedAt: null },
      select: { id: true, title: true, createdAt: true },
      orderBy: { createdAt: "desc" },
      take: 3,
    }),
    prisma.task.findMany({
      where: {
        organizationId,
        deletedAt: null,
        dueDate: { gte: now },
        status: { not: "DONE" },
      },
      select: {
        title: true,
        dueDate: true,
        project: { select: { name: true } },
      },
      orderBy: { dueDate: "asc" },
      take: 5,
    }),
    prisma.project.findMany({
      where: {
        organizationId,
        deletedAt: null,
        status: "ACTIVE",
        tasks: { none: { deletedAt: null, status: { not: "DONE" } } },
      },
      select: { id: true, name: true },
    }),
    prisma.client.findMany({
      where: {
        organizationId,
        deletedAt: null,
        status: "ACTIVE",
        createdAt: { lte: oneMonthAgo },
      },
      select: { id: true, name: true },
    }),
  ]);

  const totalTasks = taskCount || 1;
  const taskCompletionRate = Math.round((doneTaskCount / totalTasks) * 100);

  const allActivity: DashboardData["recentActivity"] = [
    ...recentClients.map((c) => ({
      type: "client" as const,
      label: "New client added",
      detail: c.name,
      timestamp: c.createdAt,
    })),
    ...recentProjects.map((p) => ({
      type: "project" as const,
      label: "New project created",
      detail: p.name,
      timestamp: p.createdAt,
    })),
    ...recentTasks.map((t) => ({
      type: "task" as const,
      label: "New task created",
      detail: t.title,
      timestamp: t.createdAt,
    })),
  ]
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    .slice(0, 5);

  const upcomingDeadlines: DashboardData["upcomingDeadlines"] = upcomingTasks
    .filter((t): t is typeof t & { dueDate: Date } => t.dueDate !== null)
    .map((t) => {
      const daysUntil = Math.ceil(
        (t.dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
      );
      const urgency = daysUntil <= 2 ? "high" : daysUntil <= 7 ? "medium" : "low";
      return {
        taskTitle: t.title,
        projectName: t.project.name,
        dueDate: t.dueDate,
        urgency,
      };
    });

  const aiAlerts: DashboardData["aiAlerts"] = [];

  const overdueCount = await prisma.task.count({
    where: {
      organizationId,
      deletedAt: null,
      status: { not: "DONE" },
      dueDate: { lt: now },
    },
  });
  if (overdueCount > 0) {
    aiAlerts.push({
      text: `${overdueCount} task${overdueCount > 1 ? "s are" : " is"} overdue`,
      icon: "alert",
      color: "text-rose-500",
    });
  }

  if (projectsWithActiveTasks.length > 0) {
    aiAlerts.push({
      text: `${projectsWithActiveTasks.length} project${projectsWithActiveTasks.length > 1 ? "s have" : " has"} no active tasks`,
      icon: "calendar",
      color: "text-primary",
    });
  }

  if (oldClients.length > 0) {
    aiAlerts.push({
      text: `${oldClients.length} client${oldClients.length > 1 ? "s were" : " was"} added over 30 days ago`,
      icon: "users",
      color: "text-amber-500",
    });
  }

  return {
    user: { name: membership?.user?.name ?? null },
    kpis: {
      clientCount,
      projectCount,
      taskCount,
      taskCompletionRate,
    },
    taskStats: {
      doneThisWeek,
      totalActive: activeTasks.length,
      dailyCompletions: dailyCompletionCounts,
    },
    recentActivity: allActivity,
    upcomingDeadlines,
    aiAlerts,
  };
}
