import type { PrismaClient } from "@/generated/prisma/client"
import { STARTER_TEMPLATES } from "@/config/prompt-templates"
import {
  DEMO_EMAIL,
  DEMO_NAME,
  DEMO_ORG_NAME,
  DEMO_ORG_SLUG,
  DEMO_REFRESH_MS,
} from "./constants"

const DAY = 24 * 60 * 60 * 1000

/** A moment `days` from now (negative = past), pinned to a working hour. */
function at(days: number, hour = 10): Date {
  const d = new Date()
  d.setUTCHours(hour, 0, 0, 0)
  return new Date(d.getTime() + days * DAY)
}

type ClientStatus = "ACTIVE" | "INACTIVE" | "LEAD"
type ProjectStatus = "ACTIVE" | "COMPLETED" | "ON_HOLD" | "CANCELLED"
type TaskStatus = "TODO" | "IN_PROGRESS" | "REVIEW" | "DONE"
type TaskPriority = "URGENT" | "HIGH" | "MEDIUM" | "LOW"

const CLIENTS: {
  key: string
  name: string
  company: string
  email: string
  phone: string
  status: ClientStatus
  notes: string
  ago: number
}[] = [
  {
    key: "techstart",
    name: "Sarah Chen",
    company: "TechStart Inc.",
    email: "sarah.chen@techstart.example",
    phone: "+1 (555) 234-5678",
    status: "ACTIVE",
    notes: "Series A SaaS startup. Full brand refresh plus a new marketing site. Prefers async updates on Fridays.",
    ago: 150,
  },
  {
    key: "northwind",
    name: "Marcus Webb",
    company: "Northwind Outdoor",
    email: "marcus@northwind.example",
    phone: "+1 (555) 301-4410",
    status: "ACTIVE",
    notes: "E-commerce retailer, seasonal peaks in Q4. Monthly retainer for paid social and email.",
    ago: 210,
  },
  {
    key: "brightside",
    name: "Dr. Priya Nair",
    company: "Brightside Dental",
    email: "priya@brightside-dental.example",
    phone: "+1 (555) 778-2093",
    status: "ACTIVE",
    notes: "Three-location dental group. Local SEO and review generation are the priority.",
    ago: 95,
  },
  {
    key: "verde",
    name: "Tomás Herrera",
    company: "Verde Kitchen",
    email: "tomas@verdekitchen.example",
    phone: "+1 (555) 660-1182",
    status: "LEAD",
    notes: "Meal-kit startup exploring a rebrand. Proposal sent, decision expected within two weeks.",
    ago: 12,
  },
  {
    key: "apex",
    name: "Jordan Blake",
    company: "Apex Fitness",
    email: "jordan@apexfitness.example",
    phone: "+1 (555) 490-7731",
    status: "ACTIVE",
    notes: "Boutique gym franchise. Launching a mobile app and a membership campaign this quarter.",
    ago: 70,
  },
  {
    key: "orbit",
    name: "Elena Petrova",
    company: "Orbit Fintech",
    email: "elena@orbitfin.example",
    phone: "+1 (555) 512-9084",
    status: "INACTIVE",
    notes: "Paused engagement while they close a funding round. Revisit in Q2.",
    ago: 320,
  },
  {
    key: "lumen",
    name: "Daniel Okafor",
    company: "Lumen Studios",
    email: "daniel@lumenstudios.example",
    phone: "+1 (555) 833-6620",
    status: "ACTIVE",
    notes: "Film and photography studio. Portfolio site rebuild and content calendar.",
    ago: 48,
  },
  {
    key: "harbor",
    name: "Grace Lindqvist",
    company: "Harbor & Pine",
    email: "grace@harborpine.example",
    phone: "+1 (555) 247-3305",
    status: "LEAD",
    notes: "Boutique hotel group. Intro call booked; interested in booking-funnel optimisation.",
    ago: 5,
  },
]

const PROJECTS: {
  key: string
  client: string
  name: string
  description: string
  status: ProjectStatus
  ago: number
}[] = [
  { key: "techstart-brand", client: "techstart", name: "TechStart Brand Refresh", description: "New visual identity, logo system, and brand guidelines ahead of the Series A announcement.", status: "ACTIVE", ago: 60 },
  { key: "techstart-site", client: "techstart", name: "TechStart Marketing Website", description: "Conversion-focused marketing site with product pages, pricing and a docs hub.", status: "ACTIVE", ago: 35 },
  { key: "northwind-q4", client: "northwind", name: "Northwind Q4 Campaign", description: "Holiday paid-social, email flows and landing pages for the Q4 peak season.", status: "ACTIVE", ago: 40 },
  { key: "northwind-email", client: "northwind", name: "Northwind Email Automation", description: "Welcome, abandoned-cart and win-back flows rebuilt in Klaviyo.", status: "COMPLETED", ago: 130 },
  { key: "brightside-seo", client: "brightside", name: "Brightside Local SEO", description: "Location pages, Google Business Profile optimisation and review generation for three clinics.", status: "ACTIVE", ago: 55 },
  { key: "apex-app", client: "apex", name: "Apex Member App Launch", description: "Go-to-market for the new member app: store listings, onboarding emails and launch creative.", status: "ACTIVE", ago: 28 },
  { key: "apex-campaign", client: "apex", name: "Apex New-Year Membership Drive", description: "Always-on acquisition campaign with referral incentives.", status: "ON_HOLD", ago: 20 },
  { key: "lumen-site", client: "lumen", name: "Lumen Portfolio Rebuild", description: "Fast, image-led portfolio site with case studies and a booking form.", status: "ACTIVE", ago: 33 },
  { key: "verde-rebrand", client: "verde", name: "Verde Kitchen Rebrand Proposal", description: "Discovery, positioning and a fixed-scope proposal for the rebrand.", status: "ACTIVE", ago: 9 },
  { key: "orbit-content", client: "orbit", name: "Orbit Thought Leadership Series", description: "Twelve-part content series on embedded finance. Paused with the client.", status: "CANCELLED", ago: 250 },
]

const TASKS: Record<
  string,
  [title: string, status: TaskStatus, priority: TaskPriority, due: number | null, description?: string][]
> = {
  "techstart-brand": [
    ["Finalise logo lockups", "DONE", "HIGH", -12, "Primary, stacked and icon-only versions with clear-space rules."],
    ["Colour palette and accessibility audit", "DONE", "MEDIUM", -9],
    ["Typography system", "REVIEW", "MEDIUM", 1, "Pairing, scale and usage rules for web and print."],
    ["Brand guidelines document", "IN_PROGRESS", "HIGH", 4, "Compile identity, voice and usage examples into a shareable PDF."],
    ["Social avatar and banner kit", "TODO", "LOW", 9],
    ["Present final identity to leadership", "TODO", "URGENT", 6],
  ],
  "techstart-site": [
    ["Sitemap and wireframes", "DONE", "HIGH", -14],
    ["Homepage design", "DONE", "HIGH", -6],
    ["Pricing page build", "IN_PROGRESS", "URGENT", -1, "Blocked on final plan names from the client."],
    ["Product feature pages", "IN_PROGRESS", "MEDIUM", 5],
    ["Docs hub information architecture", "TODO", "MEDIUM", 11],
    ["Analytics and consent setup", "TODO", "LOW", 14],
    ["Pre-launch QA checklist", "TODO", "HIGH", 18],
  ],
  "northwind-q4": [
    ["Campaign strategy and audience map", "DONE", "HIGH", -20],
    ["Creative concepts: hero and retargeting", "DONE", "HIGH", -11],
    ["Holiday landing page", "REVIEW", "URGENT", 0, "Waiting on legal copy for the shipping promise."],
    ["Meta and TikTok ad set build", "IN_PROGRESS", "HIGH", 3],
    ["Gift guide email series", "IN_PROGRESS", "MEDIUM", 7],
    ["Weekly performance report template", "TODO", "LOW", 10],
    ["Black Friday budget re-forecast", "TODO", "URGENT", 2],
  ],
  "northwind-email": [
    ["Flow architecture", "DONE", "HIGH", -90],
    ["Welcome series build", "DONE", "MEDIUM", -80],
    ["Abandoned-cart flow", "DONE", "HIGH", -70],
    ["Win-back flow and handover", "DONE", "MEDIUM", -60],
  ],
  "brightside-seo": [
    ["Keyword research per location", "DONE", "HIGH", -25],
    ["Location landing pages (3)", "IN_PROGRESS", "HIGH", 2],
    ["Google Business Profile clean-up", "IN_PROGRESS", "MEDIUM", -2, "Duplicate listing for the Eastside clinic still needs merging."],
    ["Review request automation", "TODO", "MEDIUM", 8],
    ["Schema markup rollout", "TODO", "LOW", 13],
    ["Monthly ranking report", "TODO", "MEDIUM", 16],
  ],
  "apex-app": [
    ["App Store and Play listing copy", "DONE", "HIGH", -7],
    ["Launch teaser video script", "REVIEW", "MEDIUM", 1],
    ["Onboarding email sequence", "IN_PROGRESS", "HIGH", 4],
    ["Influencer outreach list", "IN_PROGRESS", "LOW", 6],
    ["In-gym signage artwork", "TODO", "MEDIUM", 9],
    ["Launch-day comms plan", "TODO", "URGENT", 12],
  ],
  "apex-campaign": [
    ["Offer and referral mechanics", "DONE", "MEDIUM", -15],
    ["Creative pack", "TODO", "MEDIUM", 20],
    ["Landing page and tracking", "TODO", "LOW", 25],
  ],
  "lumen-site": [
    ["Content audit and shot list", "DONE", "MEDIUM", -18],
    ["Design system and homepage", "DONE", "HIGH", -8],
    ["Case study templates", "IN_PROGRESS", "MEDIUM", 3],
    ["Image optimisation pipeline", "IN_PROGRESS", "HIGH", 5],
    ["Booking form and calendar integration", "TODO", "HIGH", 10],
    ["Launch and redirects", "TODO", "URGENT", 15],
  ],
  "verde-rebrand": [
    ["Discovery call and notes", "DONE", "HIGH", -6],
    ["Competitor and positioning review", "IN_PROGRESS", "MEDIUM", 2],
    ["Proposal draft and pricing", "IN_PROGRESS", "URGENT", 3],
    ["Follow-up with decision maker", "TODO", "HIGH", 8],
  ],
  "orbit-content": [
    ["Editorial calendar", "DONE", "LOW", -200],
    ["Pillar article 1: embedded finance 101", "DONE", "MEDIUM", -190],
  ],
}

const NOTES: { project: string; title: string; content: string; pinned: boolean; ago: number }[] = [
  {
    project: "techstart-brand",
    title: "Kickoff call summary",
    pinned: true,
    ago: 58,
    content:
      "## Goals\n- Look like a platform company, not a point tool\n- Ship before the Series A announcement\n\n## Decisions\n- Keep the existing wordmark shape, modernise the symbol\n- Sarah approves, Mei (CEO) has final say\n\n## Next\n- Moodboards by Friday",
  },
  {
    project: "techstart-site",
    title: "Pricing page open questions",
    pinned: false,
    ago: 3,
    content:
      "- Final plan names still pending from TechStart\n- Do we show annual toggle by default? Leaning yes\n- Enterprise CTA: contact form vs. calendar link",
  },
  {
    project: "northwind-q4",
    title: "Q4 budget and targets",
    pinned: true,
    ago: 38,
    content:
      "**Total media budget:** $84k\n\n| Channel | Share |\n|---|---|\n| Meta | 45% |\n| TikTok | 20% |\n| Google | 25% |\n| Email/SMS | 10% |\n\nTarget blended ROAS: 4.2",
  },
  {
    project: "northwind-q4",
    title: "Creative feedback round 2",
    pinned: false,
    ago: 6,
    content:
      "Marcus loves the lifestyle concept, wants fewer product-only shots. Swap carousel card 3 and add a clear delivery-date message for the retargeting set.",
  },
  {
    project: "brightside-seo",
    title: "Clinic locations and hours",
    pinned: false,
    ago: 50,
    content: "Downtown (Mon–Sat), Eastside (Mon–Fri), Lakeview (Tue–Sun). Eastside has a duplicate GBP listing that must be merged before we touch categories.",
  },
  {
    project: "apex-app",
    title: "Launch timeline",
    pinned: true,
    ago: 25,
    content:
      "1. Store listings approved — week 1\n2. Teaser video — week 2\n3. Influencer seeding — week 2–3\n4. **Launch day** — end of week 4\n5. Retention emails — week 5 onward",
  },
  {
    project: "lumen-site",
    title: "Performance targets",
    pinned: false,
    ago: 30,
    content: "LCP under 2s on mobile, total image weight under 1.2MB per page, no layout shift on hero. Use AVIF with WebP fallback.",
  },
  {
    project: "verde-rebrand",
    title: "Discovery call notes",
    pinned: true,
    ago: 6,
    content:
      "Tomás wants to move from 'healthy meal kits' to a warmer, family-table positioning. Budget approved in principle; wants a fixed price and a four-week timeline.",
  },
  {
    project: "northwind-email",
    title: "Handover checklist",
    pinned: false,
    ago: 60,
    content: "Flows documented in Notion, naming conventions agreed, monthly report scheduled. Retainer continues on the Q4 campaign.",
  },
  {
    project: "techstart-brand",
    title: "Competitor visual audit",
    pinned: false,
    ago: 52,
    content: "Reviewed six competitors. Most lean on purple gradients and abstract nodes. Opportunity: confident, editorial typography with one bold accent colour.",
  },
]

const KNOWLEDGE: {
  key: string
  title: string
  category: string
  tags: string[]
  pinned: boolean
  projects: string[]
  content: string
  ago: number
}[] = [
  {
    key: "onboarding",
    title: "Client Onboarding Playbook",
    category: "Process",
    tags: ["onboarding", "checklist"],
    pinned: true,
    projects: [],
    ago: 140,
    content:
      "## Week 1\n1. Kickoff call and goals document\n2. Collect brand assets and platform access\n3. Set up shared project board and reporting cadence\n\n## Week 2\n- First deliverable review\n- Confirm success metrics",
  },
  {
    key: "brand-voice",
    title: "Agency Brand Voice Guide",
    category: "Brand Guidelines",
    tags: ["voice", "copywriting"],
    pinned: true,
    projects: ["techstart-brand"],
    ago: 110,
    content: "Clear, confident, never jargon-heavy. Prefer active voice and concrete numbers. Avoid superlatives without proof.",
  },
  {
    key: "reporting",
    title: "Monthly Reporting Template",
    category: "Style Guide",
    tags: ["reporting", "analytics"],
    pinned: false,
    projects: ["northwind-q4", "brightside-seo"],
    ago: 90,
    content: "Sections: headline results, wins, what didn't work, next month's plan. Always include a one-line recommendation at the top.",
  },
  {
    key: "seo-checklist",
    title: "Local SEO Launch Checklist",
    category: "Process",
    tags: ["seo", "local"],
    pinned: false,
    projects: ["brightside-seo"],
    ago: 75,
    content: "- Claim and verify GBP\n- NAP consistency audit\n- Location pages with unique copy\n- Review request flow\n- Citation clean-up",
  },
  {
    key: "paid-social",
    title: "Paid Social Testing Framework",
    category: "General",
    tags: ["paid-social", "testing"],
    pinned: false,
    projects: ["northwind-q4", "apex-app"],
    ago: 60,
    content: "Test one variable at a time. Minimum 7 days or 50 conversions per variant. Kill losers at 2x target CPA. Document learnings in the weekly report.",
  },
  {
    key: "proposal",
    title: "Proposal & Pricing Guidelines",
    category: "Client Reference",
    tags: ["proposals", "pricing"],
    pinned: false,
    projects: ["verde-rebrand"],
    ago: 45,
    content: "Lead with the outcome, then scope, then price. Offer three tiers. Fixed-fee for defined scope, retainer for ongoing work. Include a clear 'what's not included'.",
  },
]

const EXECUTIONS = [
  {
    template: 0,
    variables: { topic: "Local SEO for dental clinics", audience: "Practice owners", tone: "Practical", word_count: "1200" },
    output:
      "**Title options**\n1. Local SEO for Dental Clinics: A Practical Guide\n2. How Dental Practices Win the 'Near Me' Search\n3. 7 Local SEO Fixes Every Dental Clinic Can Do This Month\n\n**Key talking points**\n- Google Business Profile completeness\n- Location pages with unique copy\n- Review velocity and response rate\n- Citation consistency",
    ago: 14,
  },
  {
    template: 4,
    variables: { platform: "Meta", product: "Member app", audience: "Local gym members", goal: "Installs", budget: "Mid" },
    output:
      "**Headline:** Your gym, now in your pocket\n\n**Variations**\n- Book classes in two taps\n- Skip the front desk\n\n**Description:** Track workouts, reserve classes and earn rewards. Download the Apex app today.",
    ago: 7,
  },
]

/**
 * Creates (or fully refreshes) the shared demo workspace.
 * Idempotent: it wipes only the demo organisation's records and rebuilds them,
 * with all dates relative to now so the demo always looks current.
 */
export async function seedDemoData(db: PrismaClient): Promise<void> {
  const user = await db.user.upsert({
    where: { email: DEMO_EMAIL },
    update: { name: DEMO_NAME, emailVerified: new Date() },
    create: { email: DEMO_EMAIL, name: DEMO_NAME, emailVerified: new Date(), role: "user" },
  })

  const org = await db.organization.upsert({
    where: { slug: DEMO_ORG_SLUG },
    update: { name: DEMO_ORG_NAME, plan: "pro" },
    create: { name: DEMO_ORG_NAME, slug: DEMO_ORG_SLUG, plan: "pro" },
  })

  await db.membership.upsert({
    where: { userId_organizationId: { userId: user.id, organizationId: org.id } },
    update: {},
    create: { userId: user.id, organizationId: org.id, role: "OWNER" },
  })

  const scope = { organizationId: org.id }
  const owner = { userId: user.id, organizationId: org.id }

  // Wipe in FK-safe order (knowledge base cascades its project links).
  await db.promptExecution.deleteMany({ where: scope })
  await db.promptTemplate.deleteMany({ where: scope })
  await db.knowledgeBase.deleteMany({ where: scope })
  await db.note.deleteMany({ where: scope })
  await db.task.deleteMany({ where: scope })
  await db.project.deleteMany({ where: scope })
  await db.client.deleteMany({ where: scope })
  await db.file.deleteMany({ where: scope })

  const clientId = (key: string) => `demo-client-${key}`
  const projectId = (key: string) => `demo-project-${key}`

  await db.client.createMany({
    data: CLIENTS.map((c) => ({
      id: clientId(c.key),
      name: c.name,
      company: c.company,
      email: c.email,
      phone: c.phone,
      status: c.status,
      notes: c.notes,
      createdAt: at(-c.ago),
      updatedAt: at(-Math.max(1, Math.floor(c.ago / 6))),
      ...owner,
    })),
  })

  await db.project.createMany({
    data: PROJECTS.map((p) => ({
      id: projectId(p.key),
      name: p.name,
      description: p.description,
      status: p.status,
      clientId: clientId(p.client),
      createdAt: at(-p.ago),
      updatedAt: at(p.status === "ACTIVE" ? -1 : -Math.floor(p.ago / 3)),
      ...owner,
    })),
  })

  let n = 0
  const tasks = Object.entries(TASKS).flatMap(([project, list]) =>
    list.map(([title, status, priority, due, description]) => {
      n += 1
      const updatedDaysAgo = status === "DONE" ? 1 + (n % 9) : status === "TODO" ? 2 + (n % 6) : n % 3
      return {
        id: `demo-task-${n}`,
        title,
        description: description ?? null,
        status,
        priority,
        dueDate: due === null ? null : at(due, 17),
        projectId: projectId(project),
        createdAt: at(-(updatedDaysAgo + 10 + (n % 12))),
        updatedAt: at(-updatedDaysAgo, 9 + (n % 8)),
        ...owner,
      }
    }),
  )
  await db.task.createMany({ data: tasks })

  await db.note.createMany({
    data: NOTES.map((note, i) => ({
      id: `demo-note-${i + 1}`,
      title: note.title,
      content: note.content,
      isPinned: note.pinned,
      projectId: projectId(note.project),
      createdAt: at(-note.ago),
      updatedAt: at(-Math.max(0, note.ago - 1)),
      ...owner,
    })),
  })

  await db.knowledgeBase.createMany({
    data: KNOWLEDGE.map((k) => ({
      id: `demo-kb-${k.key}`,
      title: k.title,
      content: k.content,
      category: k.category,
      tags: k.tags,
      isPinned: k.pinned,
      createdAt: at(-k.ago),
      updatedAt: at(-Math.floor(k.ago / 4)),
      ...owner,
    })),
  })

  await db.projectKnowledgeBase.createMany({
    data: KNOWLEDGE.flatMap((k) =>
      k.projects.map((p) => ({
        id: `demo-kbp-${k.key}-${p}`,
        knowledgeBaseId: `demo-kb-${k.key}`,
        projectId: projectId(p),
      })),
    ),
  })

  const templates = STARTER_TEMPLATES.map((t, i) => ({
    id: `demo-template-${i + 1}`,
    name: t.name,
    description: t.description,
    content: t.content,
    category: t.category,
    tags: [...t.tags],
    isPinned: i < 2,
    createdAt: at(-(100 - i * 12)),
    updatedAt: at(-(30 - i * 4)),
    ...owner,
  }))
  await db.promptTemplate.createMany({ data: templates })

  await db.promptExecution.createMany({
    data: EXECUTIONS.map((e, i) => {
      const template = templates[e.template]
      let prompt: string = template.content
      for (const [k, v] of Object.entries(e.variables)) {
        prompt = prompt.replaceAll(`{{${k}}}`, v)
      }
      return {
        id: `demo-exec-${i + 1}`,
        templateId: template.id,
        variables: e.variables,
        prompt,
        output: e.output,
        model: "openai/gpt-oss-120b",
        tokensUsed: 640 + i * 210,
        createdAt: at(-e.ago),
        ...owner,
      }
    }),
  })
}

/**
 * Makes sure the demo workspace exists and is reasonably fresh. Cheap in the
 * common case (two small queries). The refresh is claimed atomically via the
 * organisation's `updatedAt`, so concurrent visitors don't all re-seed.
 */
export async function ensureDemoData(db: PrismaClient): Promise<void> {
  const [user, org] = await Promise.all([
    db.user.findUnique({ where: { email: DEMO_EMAIL }, select: { id: true } }),
    db.organization.findUnique({ where: { slug: DEMO_ORG_SLUG }, select: { id: true } }),
  ])

  if (!user || !org) {
    await seedDemoData(db)
    return
  }

  const claimed = await db.organization.updateMany({
    where: { id: org.id, updatedAt: { lt: new Date(Date.now() - DEMO_REFRESH_MS) } },
    data: { plan: "pro" },
  })
  if (claimed.count === 1) {
    await seedDemoData(db)
  }
}
