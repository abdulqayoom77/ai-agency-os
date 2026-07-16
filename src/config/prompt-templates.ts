export const PROMPT_CATEGORIES = [
  { value: "content", label: "Content Creation" },
  { value: "seo", label: "SEO" },
  { value: "social", label: "Social Media" },
  { value: "email", label: "Email" },
  { value: "ads", label: "Advertising" },
  { value: "strategy", label: "Strategy" },
  { value: "general", label: "General" },
] as const

export type PromptCategory = (typeof PROMPT_CATEGORIES)[number]["value"]

export const STARTER_TEMPLATES = [
  {
    name: "Content Brief",
    description: "Generate a detailed content brief for blog posts or articles",
    content: `Create a comprehensive content brief for a blog post about {{topic}}.

Target audience: {{audience}}
Tone: {{tone}}
Word count: {{word_count}}

Include:
1. Title suggestions (3-5 options)
2. Key talking points
3. Target keywords
4. Outline with H2/H3 structure
5. Internal linking opportunities
6. CTA recommendations`,
    category: "content",
    tags: ["blog", "content-plan"],
  },
  {
    name: "SEO Audit",
    description: "Perform a quick SEO audit for a webpage",
    content: `Perform an SEO audit for the following webpage:

URL: {{url}}
Target keyword: {{keyword}}

Analyze:
1. Title tag optimization
2. Meta description quality
3. Header structure (H1-H6)
4. Keyword density and placement
5. Internal/external links
6. Image alt text
7. Page speed considerations
8. Mobile-friendliness

Provide actionable recommendations for each area.`,
    category: "seo",
    tags: ["audit", "optimization"],
  },
  {
    name: "Social Media Post",
    description: "Create engaging social media content",
    content: `Create a {{platform}} post about {{topic}}.

Brand voice: {{tone}}
Target audience: {{audience}}
Goal: {{goal}}

Requirements:
- Engaging hook in the first line
- Clear value proposition
- Call to action
- Relevant hashtags (5-10)
- Character count appropriate for {{platform}}

Also provide 3 alternative versions for A/B testing.`,
    category: "social",
    tags: ["post", "engagement"],
  },
  {
    name: "Email Sequence",
    description: "Write a marketing email sequence",
    content: `Write a {{sequence_length}}-email sequence for {{campaign_name}}.

Product/Service: {{product}}
Target audience: {{audience}}
Goal: {{goal}}
Tone: {{tone}}

For each email provide:
1. Subject line (with A/B test variant)
2. Preview text
3. Body content
4. CTA

Sequence flow: {{flow_description}}`,
    category: "email",
    tags: ["sequence", "drip"],
  },
  {
    name: "Ad Copy",
    description: "Generate advertising copy for various platforms",
    content: `Create ad copy for {{platform}}.

Product/Service: {{product}}
Target audience: {{audience}}
Campaign goal: {{goal}}
Budget tier: {{budget}}

Provide:
1. Primary headline (30 chars max)
2. Headline variations (2-3)
3. Description lines
4. Display URL path
5. Extensions (if applicable)
6. Audience targeting suggestions
7. Estimated best practices for this format`,
    category: "ads",
    tags: ["copy", "ppc"],
  },
] as const

export const GROQ_MODELS = {
  fast: "llama-3.3-70b-versatile",
  balanced: "mixtral-8x7b-32768",
} as const

export const DEFAULT_MODEL = GROQ_MODELS.fast
