import "dotenv/config"
import { PrismaClient } from "./src/generated/prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"
import bcrypt from "bcryptjs"

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
})
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log("Seeding database...")

  // 1. Create user
  const hashedPassword = await bcrypt.hash("password123", 12)
  const user = await prisma.user.create({
    data: {
      name: "Alex Rivera",
      email: "alex@blueskyagency.com",
      emailVerified: new Date(),
      password: hashedPassword,
      image: null,
    },
  })
  console.log(`User created: ${user.email}`)

  // 2. Create organization
  const org = await prisma.organization.create({
    data: {
      name: "BlueSky Creative Agency",
      slug: "bluesky-creative",
      plan: "pro",
    },
  })

  await prisma.membership.create({
    data: {
      userId: user.id,
      organizationId: org.id,
      role: "OWNER",
    },
  })
  console.log(`Organization created: ${org.name}`)

  // 3. Create clients
  const clients = await Promise.all([
    prisma.client.create({
      data: {
        name: "Sarah Chen",
        email: "sarah@techstart.io",
        phone: "+1 (555) 234-5678",
        company: "TechStart Inc.",
        status: "ACTIVE",
        notes: "SaaS startup, Series A funded. Needs full brand identity and marketing website.",
        userId: user.id,
        organizationId: org.id,
      },
    }),
    prisma.client.create({
      data: {
        name: "Marcus Johnson",
        email: "marcus@greenleaf.co",
        phone: "+1 (555) 345-6789",
        company: "GreenLeaf Organics",
        status: "ACTIVE",
        notes: "Organic food brand. Wants social media overhaul and packaging redesign.",
        userId: user.id,
        organizationId: org.id,
      },
    }),
    prisma.client.create({
      data: {
        name: "Priya Patel",
        email: "priya@urbanfitness.com",
        phone: "+1 (555) 456-7890",
        company: "Urban Fitness Studio",
        status: "ACTIVE",
        notes: "Boutique fitness chain, 3 locations. Rebranding initiative.",
        userId: user.id,
        organizationId: org.id,
      },
    }),
    prisma.client.create({
      data: {
        name: "David Kim",
        email: "david@aurorafinance.com",
        phone: "+1 (555) 567-8901",
        company: "Aurora Finance",
        status: "LEAD",
        notes: "Potential new client. Interested in website redesign and content strategy.",
        userId: user.id,
        organizationId: org.id,
      },
    }),
    prisma.client.create({
      data: {
        name: "Lisa Thompson",
        email: "lisa@sunsettravel.com",
        phone: "+1 (555) 678-9012",
        company: "Sunset Travel Co.",
        status: "INACTIVE",
        notes: "Paused project. May resume in Q3.",
        userId: user.id,
        organizationId: org.id,
      },
    }),
  ])
  console.log(`Clients created: ${clients.length}`)

  // 4. Create projects
  const projects = await Promise.all([
    // TechStart projects
    prisma.project.create({
      data: {
        name: "TechStart Brand Identity",
        description: "Complete brand identity package including logo, color palette, typography, and brand guidelines for TechStart's Series A launch.",
        status: "ACTIVE",
        clientId: clients[0].id,
        userId: user.id,
        organizationId: org.id,
      },
    }),
    prisma.project.create({
      data: {
        name: "TechStart Marketing Website",
        description: "High-converting marketing website built with Next.js. Landing page, product features, pricing, and blog.",
        status: "ACTIVE",
        clientId: clients[0].id,
        userId: user.id,
        organizationId: org.id,
      },
    }),
    // GreenLeaf projects
    prisma.project.create({
      data: {
        name: "GreenLeaf Social Media Refresh",
        description: "Overhaul social media presence across Instagram, TikTok, and LinkedIn. New content strategy, templates, and posting schedule.",
        status: "ACTIVE",
        clientId: clients[1].id,
        userId: user.id,
        organizationId: org.id,
      },
    }),
    prisma.project.create({
      data: {
        name: "GreenLeaf Packaging Redesign",
        description: "Redesign product packaging for the entire organic food line. Sustainable materials, modern aesthetic.",
        status: "ON_HOLD",
        clientId: clients[1].id,
        userId: user.id,
        organizationId: org.id,
      },
    }),
    // Urban Fitness projects
    prisma.project.create({
      data: {
        name: "Urban Fitness Rebrand",
        description: "Complete rebrand across all 3 locations. New logo, interior signage, merchandise, and digital presence.",
        status: "ACTIVE",
        clientId: clients[2].id,
        userId: user.id,
        organizationId: org.id,
      },
    }),
    // Aurora Finance (lead)
    prisma.project.create({
      data: {
        name: "Aurora Finance Website",
        description: "Proposed website redesign for Aurora Finance. Modern, trust-building design with conversion optimization.",
        status: "ACTIVE",
        clientId: clients[3].id,
        userId: user.id,
        organizationId: org.id,
      },
    }),
    // Sunset Travel (inactive)
    prisma.project.create({
      data: {
        name: "Sunset Travel Rebrand",
        description: "Brand refresh for Sunset Travel. New visual identity and marketing collateral.",
        status: "ON_HOLD",
        clientId: clients[4].id,
        userId: user.id,
        organizationId: org.id,
      },
    }),
  ])
  console.log(`Projects created: ${projects.length}`)

  // 5. Create tasks
  const now = new Date()
  const inDays = (d: number) => {
    const date = new Date(now)
    date.setDate(date.getDate() + d)
    return date
  }
  const daysAgo = (d: number) => {
    const date = new Date(now)
    date.setDate(date.getDate() - d)
    return date
  }

  const tasks = [
    // TechStart Brand Identity
    { title: "Discovery call with Sarah", description: "Understand TechStart's vision, competitors, and target audience", status: "DONE" as const, priority: "HIGH" as const, projectId: projects[0].id, dueDate: daysAgo(14) },
    { title: "Competitor brand audit", description: "Analyze 5 competitor brand identities in the SaaS space", status: "DONE" as const, priority: "MEDIUM" as const, projectId: projects[0].id, dueDate: daysAgo(10) },
    { title: "Mood board creation", description: "Create 3 mood board directions for TechStart brand", status: "DONE" as const, priority: "HIGH" as const, projectId: projects[0].id, dueDate: daysAgo(7) },
    { title: "Logo concept development", description: "Develop 3 logo concepts based on approved mood board", status: "IN_PROGRESS" as const, priority: "HIGH" as const, projectId: projects[0].id, dueDate: inDays(3) },
    { title: "Color palette finalization", description: "Finalize primary, secondary, and accent colors", status: "TODO" as const, priority: "MEDIUM" as const, projectId: projects[0].id, dueDate: inDays(7) },
    { title: "Typography selection", description: "Choose heading and body typefaces", status: "TODO" as const, priority: "MEDIUM" as const, projectId: projects[0].id, dueDate: inDays(7) },
    { title: "Brand guidelines document", description: "Create comprehensive brand guidelines PDF", status: "TODO" as const, priority: "HIGH" as const, projectId: projects[0].id, dueDate: inDays(14) },

    // TechStart Website
    { title: "Wireframe homepage", description: "Low-fidelity wireframe for the main landing page", status: "DONE" as const, priority: "HIGH" as const, projectId: projects[1].id, dueDate: daysAgo(5) },
    { title: "Wireframe product pages", description: "Wireframes for features, pricing, and about pages", status: "IN_PROGRESS" as const, priority: "HIGH" as const, projectId: projects[1].id, dueDate: inDays(2) },
    { title: "UI design system setup", description: "Set up Tailwind tokens and component library in Figma", status: "TODO" as const, priority: "URGENT" as const, projectId: projects[1].id, dueDate: inDays(1) },
    { title: "Homepage visual design", description: "High-fidelity design for homepage", status: "TODO" as const, priority: "HIGH" as const, projectId: projects[1].id, dueDate: inDays(10) },
    { title: "Next.js project setup", description: "Initialize Next.js 16 project with TypeScript and Tailwind", status: "TODO" as const, priority: "MEDIUM" as const, projectId: projects[1].id, dueDate: inDays(14) },

    // GreenLeaf Social Media
    { title: "Content audit", description: "Review last 3 months of social media performance", status: "DONE" as const, priority: "HIGH" as const, projectId: projects[2].id, dueDate: daysAgo(12) },
    { title: "Competitor social analysis", description: "Analyze top 5 organic food brands on social", status: "DONE" as const, priority: "MEDIUM" as const, projectId: projects[2].id, dueDate: daysAgo(8) },
    { title: "Content calendar Q3", description: "Plan 3 months of content across all platforms", status: "IN_PROGRESS" as const, priority: "HIGH" as const, projectId: projects[2].id, dueDate: inDays(5) },
    { title: "Instagram template pack", description: "Design 10 reusable post and story templates", status: "TODO" as const, priority: "MEDIUM" as const, projectId: projects[2].id, dueDate: inDays(12) },
    { title: "TikTok content strategy", description: "Develop video content concepts and hooks", status: "TODO" as const, priority: "MEDIUM" as const, projectId: projects[2].id, dueDate: inDays(15) },

    // GreenLeaf Packaging
    { title: "Packaging material research", description: "Research sustainable packaging options and vendors", status: "TODO" as const, priority: "MEDIUM" as const, projectId: projects[3].id, dueDate: inDays(30) },

    // Urban Fitness Rebrand
    { title: "Brand discovery workshop", description: "Half-day workshop with Urban Fitness leadership", status: "DONE" as const, priority: "URGENT" as const, projectId: projects[4].id, dueDate: daysAgo(20) },
    { title: "Brand strategy document", description: "Define brand positioning, voice, and values", status: "DONE" as const, priority: "HIGH" as const, projectId: projects[4].id, dueDate: daysAgo(14) },
    { title: "Logo redesign concepts", description: "3 logo directions for the rebrand", status: "DONE" as const, priority: "HIGH" as const, projectId: projects[4].id, dueDate: daysAgo(7) },
    { title: "Interior signage mockups", description: "Mock up new signage for all 3 locations", status: "IN_PROGRESS" as const, priority: "HIGH" as const, projectId: projects[4].id, dueDate: inDays(5) },
    { title: "Merchandise design", description: "Design branded t-shirts, water bottles, and towels", status: "TODO" as const, priority: "MEDIUM" as const, projectId: projects[4].id, dueDate: inDays(14) },
    { title: "Social media templates", description: "New branded templates for Instagram and Facebook", status: "TODO" as const, priority: "LOW" as const, projectId: projects[4].id, dueDate: inDays(21) },

    // Aurora Finance
    { title: "Initial consultation", description: "First meeting with Aurora Finance team", status: "TODO" as const, priority: "HIGH" as const, projectId: projects[5].id, dueDate: inDays(7) },

    // Sunset Travel (paused)
    { title: "Brand audit", description: "Review existing brand assets and identify gaps", status: "IN_PROGRESS" as const, priority: "MEDIUM" as const, projectId: projects[6].id, dueDate: null },
  ]

  for (const task of tasks) {
    await prisma.task.create({
      data: {
        ...task,
        userId: user.id,
        organizationId: org.id,
      },
    })
  }
  console.log(`Tasks created: ${tasks.length}`)

  // 6. Create notes
  const notes = [
    { title: "TechStart Discovery Notes", content: "Sarah wants a modern, clean brand that conveys trust and innovation. Target audience is CTOs and engineering leaders at mid-size companies. Competitors include Linear, Vercel, and Railway. Budget: $15,000 for brand + $25,000 for website. Timeline: 8 weeks.", projectId: projects[0].id, isPinned: true },
    { title: "Brand Mood Board Direction A", content: "Minimalist approach with lots of white space. Monochromatic with a single accent color (electric blue or green). Clean sans-serif typography. Feels premium and technical.", projectId: projects[0].id, isPinned: false },
    { title: "Brand Mood Board Direction B", content: "More vibrant and energetic. Gradient-heavy with purple-to-blue palette. Rounded typography. Feels approachable and modern. More startup-y than corporate.", projectId: projects[0].id, isPinned: false },
    { title: "TechStart Website Sitemap", content: "Homepage\n- Hero section with product screenshot\n- Feature highlights (3 cards)\n- Social proof / testimonials\n- CTA section\n\nProduct\n- Core features\n- Integrations\n- Security\n\nPricing\n- 3 tiers: Starter, Pro, Enterprise\n- FAQ section\n\nAbout\n- Team\n- Mission\n- Careers\n\nBlog\n- Technical articles\n- Company updates", projectId: projects[1].id, isPinned: true },
    { title: "GreenLeaf Content Pillars", content: "1. Farm-to-table stories (behind the scenes of sourcing)\n2. Recipe content (quick meals using GreenLeaf products)\n3. Sustainability tips (eco-friendly living)\n4. Team spotlights (farmers, employees)\n5. Customer stories and testimonials\n\nPosting frequency:\n- Instagram: 5x/week (3 feed, 2 stories)\n- TikTok: 3x/week\n- LinkedIn: 2x/week", projectId: projects[2].id, isPinned: true },
    { title: "Urban Fitness Rebrand Brief", content: "Key themes from workshop:\n- Move from 'gym' to 'wellness community'\n- Target audience: professionals 28-45\n- Values: inclusivity, expert guidance, results\n- Tone: motivating but not aggressive\n- Visual: clean, energetic, premium feel\n\nDeliverables:\n- New logo and wordmark\n- Color palette (primary: deep teal, accent: coral)\n- Interior signage for 3 locations\n- Merch line (6 items)\n- Social media refresh\n- Website redesign", projectId: projects[4].id, isPinned: true },
    { title: "Weekly Standup Notes - Week 28", content: "Team sync - July 14, 2026\n\nCompleted:\n- TechStart mood boards approved (Direction A wins)\n- GreenLeaf content audit finalized\n- Urban Fitness brand strategy doc delivered\n\nIn Progress:\n- TechStart logo concepts (3 directions due Friday)\n- GreenLeaf Q3 content calendar\n- Urban Fitness signage mockups\n\nBlockers:\n- Need GreenLeaf packaging vendor quotes before proceeding\n- Aurora Finance hasn't confirmed kickoff date\n\nNext Week:\n- TechStart logo review meeting\n- GreenLeaf template pack kickoff\n- Urban Fitness merchandise vendor selection", projectId: projects[0].id, isPinned: false },
  ]

  for (const note of notes) {
    await prisma.note.create({
      data: {
        ...note,
        userId: user.id,
        organizationId: org.id,
      },
    })
  }
  console.log(`Notes created: ${notes.length}`)

  // 7. Create knowledge base articles
  const kbArticles = [
    { title: "Agency Brand Voice Guide", content: "Our agency voice is:\n\n- Professional but warm\n- Confident without being arrogant\n- Clear and concise (no jargon unless necessary)\n- Action-oriented\n- Data-informed\n\nWriting rules:\n1. Start with the 'why' before the 'what'\n2. Use active voice\n3. Keep sentences under 25 words when possible\n4. Use bullet points for lists of 3+ items\n5. End sections with a clear next step or CTA", category: "Brand", tags: ["branding", "voice", "copywriting", "guidelines"] },
    { title: "Client Onboarding Process", content: "Step 1: Welcome email (within 1 hour of contract signing)\nStep 2: Kickoff call scheduling (within 3 business days)\nStep 3: Brand asset collection (logos, fonts, colors, existing materials)\nStep 4: Discovery workshop (half-day session)\nStep 5: Project brief creation and approval\nStep 6: Timeline and milestone setup in project management tool\nStep 7: Weekly status update cadence established\n\nKey deliverables:\n- Signed SOW\n- Brand asset folder\n- Discovery notes\n- Project brief\n- Gantt chart / timeline", category: "Process", tags: ["onboarding", "client", "process", "workflow"] },
    { title: "Pricing Structure 2026", content: "Hourly Rates:\n- Strategy: $175/hr\n- Design: $150/hr\n- Development: $175/hr\n- Content: $125/hr\n\nProject Packages:\n- Brand Identity Starter: $8,000-$12,000\n- Brand Identity Complete: $15,000-$25,000\n- Marketing Website: $20,000-$40,000\n- Social Media Management: $3,000-$5,000/mo\n- Content Strategy: $5,000-$8,000\n\nRetainer Options:\n- Essential: $5,000/mo (20 hours)\n- Growth: $10,000/mo (50 hours)\n- Enterprise: $20,000/mo (120 hours)\n\nPayment terms:\n- 50% upfront for projects under $15,000\n- 30/30/40 split for projects over $15,000\n- Net 15 for retainers", category: "Business", tags: ["pricing", "rates", "packages", "business"] },
    { title: "Design System Standards", content: "Our design system follows these principles:\n\n1. Consistency: All components follow the same visual language\n2. Accessibility: WCAG 2.1 AA minimum compliance\n3. Responsiveness: Mobile-first approach\n4. Performance: Lazy loading, optimized assets\n\nComponent library:\n- Button: Primary, Secondary, Ghost, Danger (4 sizes)\n- Input: Text, Textarea, Select, Checkbox, Radio\n- Card: Default, Interactive, Stats\n- Modal: Dialog, Drawer, Alert\n- Navigation: Sidebar, Topbar, Breadcrumbs\n\nColor tokens:\n- Primary: hsl(222, 47%, 11%)\n- Accent: hsl(262, 83%, 58%)\n- Success: hsl(142, 71%, 45%)\n- Warning: hsl(38, 92%, 50%)\n- Error: hsl(0, 84%, 60%)", category: "Design", tags: ["design-system", "components", "tokens", "standards"] },
    { title: "Social Media Best Practices", content: "Instagram:\n- Post 3-5x per week\n- Use 20-30 hashtags (mix of niche and broad)\n- Stories daily (behind-the-scenes, polls, Q&A)\n- Reels perform 2x better than static posts\n- Best times: Tue-Thu 11am-1pm, 7-9pm\n\nTikTok:\n- Post 3-5x per week\n- Hook in first 1-2 seconds\n- Keep videos 15-60 seconds\n- Trending sounds boost reach\n- Best times: Mon-Fri 10am-12pm, 7-10pm\n\nLinkedIn:\n- Post 2-3x per week\n- Long-form posts get 2x engagement\n- Share industry insights, not just promotions\n- Best times: Tue-Thu 8-10am\n\nGeneral:\n- Always include a CTA\n- Respond to comments within 2 hours\n- Repurpose top content across platforms", category: "Marketing", tags: ["social-media", "instagram", "tiktok", "linkedin", "best-practices"] },
  ]

  for (const article of kbArticles) {
    await prisma.knowledgeBase.create({
      data: {
        ...article,
        userId: user.id,
        organizationId: org.id,
      },
    })
  }
  console.log(`Knowledge base articles created: ${kbArticles.length}`)

  // 8. Create prompt templates
  const templates = [
    { name: "Client Status Email", description: "Draft a professional status update email for a client", content: "Write a professional email updating {client_name} on the progress of {project_name}.\n\nKey updates:\n{updates}\n\nNext steps:\n{next_steps}\n\nTone: Professional, confident, positive. Keep under 200 words.", category: "email", tags: ["client", "status", "email"] },
    { name: "Project Proposal", description: "Generate a project proposal outline", content: "Create a project proposal for {project_name} for {client_name} at {company}.\n\nScope: {scope}\nBudget range: {budget}\nTimeline: {timeline}\n\nInclude: executive summary, objectives, deliverables, timeline, investment, and next steps.", category: "proposal", tags: ["proposal", "sales", "client"] },
    { name: "Social Media Caption", description: "Write an engaging social media caption", content: "Write a {platform} caption for a post about {topic}.\n\nBrand voice: {brand_voice}\nTarget audience: {audience}\nInclude: hook, value, CTA\nHashtags: Include 10-15 relevant hashtags\nKeep under 300 characters for main caption.", category: "social", tags: ["social-media", "caption", "instagram"] },
    { name: "Meeting Agenda", description: "Create a structured meeting agenda", content: "Create a meeting agenda for a {meeting_type} with {attendees}.\n\nPurpose: {purpose}\nDuration: {duration}\n\nInclude: discussion items, time allocations, action items section, and notes section.", category: "productivity", tags: ["meeting", "agenda", "planning"] },
    { name: "Brand Audit Questions", description: "Questions to ask during a brand discovery session", content: "Generate 10 brand discovery questions for {client_name} at {company}.\n\nIndustry: {industry}\nProject type: {project_type}\n\nCover: brand perception, competitors, target audience, values, voice, visual preferences, goals, and success metrics.", category: "strategy", tags: ["brand", "discovery", "questions"] },
  ]

  for (const template of templates) {
    await prisma.promptTemplate.create({
      data: {
        ...template,
        userId: user.id,
        organizationId: org.id,
      },
    })
  }
  console.log(`Prompt templates created: ${templates.length}`)

  console.log("\n--- Seed Complete ---")
  console.log(`Login credentials:`)
  console.log(`  Email: alex@blueskyagency.com`)
  console.log(`  Password: password123`)
}

main()
  .catch((e) => {
    console.error("Seed failed:", e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
