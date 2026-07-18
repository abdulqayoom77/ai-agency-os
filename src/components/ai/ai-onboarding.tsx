"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Loader2, Sparkles, ArrowRight, CheckCircle } from "lucide-react"
import {
  completeOnboarding,
  getOnboardingStatus,
  type OnboardingAnswers,
} from "@/lib/ai/actions/onboarding"

type OnboardingStep = "welcome" | "agency" | "size" | "usecase" | "tools" | "complete"

export function AIOnboarding() {
  const router = useRouter()
  const [step, setStep] = useState<OnboardingStep>("welcome")
  const [isCompleting, setIsCompleting] = useState(false)
  const [answers, setAnswers] = useState<OnboardingAnswers>({
    agencyType: "",
    teamSize: "",
    mainUseCase: "",
    currentTools: [],
  })

  const handleNext = () => {
    const steps: OnboardingStep[] = ["welcome", "agency", "size", "usecase", "tools", "complete"]
    const currentIndex = steps.indexOf(step)
    if (currentIndex < steps.length - 1) {
      setStep(steps[currentIndex + 1])
    }
  }

  const handleComplete = async () => {
    setIsCompleting(true)
    try {
      const result = await completeOnboarding(answers)
      if (result.success) {
        setStep("complete")
      }
    } finally {
      setIsCompleting(false)
    }
  }

  const handleToolToggle = (tool: string) => {
    setAnswers((prev) => ({
      ...prev,
      currentTools: prev.currentTools.includes(tool)
        ? prev.currentTools.filter((t) => t !== tool)
        : [...prev.currentTools, tool],
    }))
  }

  if (step === "welcome") {
    return (
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5" />
            Welcome to ContextOS
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Let&apos;s set up your AI-native workspace in 2 minutes.
          </p>
          <Button onClick={handleNext} className="w-full">
            Get Started
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    )
  }

  if (step === "agency") {
    return (
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle>What type of agency do you run?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <RadioGroup
            value={answers.agencyType}
            onValueChange={(v: string) => setAnswers((prev) => ({ ...prev, agencyType: v }))}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="marketing" id="marketing" />
              <Label htmlFor="marketing">Marketing Agency</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="design" id="design" />
              <Label htmlFor="design">Design Agency</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="development" id="development" />
              <Label htmlFor="development">Development Agency</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="content" id="content" />
              <Label htmlFor="content">Content Agency</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="general" id="general" />
              <Label htmlFor="general">Other</Label>
            </div>
          </RadioGroup>
          <Button onClick={handleNext} disabled={!answers.agencyType} className="w-full">
            Next
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    )
  }

  if (step === "size") {
    return (
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle>How big is your team?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <RadioGroup
            value={answers.teamSize}
            onValueChange={(v: string) => setAnswers((prev) => ({ ...prev, teamSize: v }))}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="solo" id="solo" />
              <Label htmlFor="solo">Just me</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="small" id="small" />
              <Label htmlFor="small">2-5 people</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="medium" id="medium" />
              <Label htmlFor="medium">6-20 people</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="large" id="large" />
              <Label htmlFor="large">20+ people</Label>
            </div>
          </RadioGroup>
          <Button onClick={handleNext} disabled={!answers.teamSize} className="w-full">
            Next
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    )
  }

  if (step === "usecase") {
    return (
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle>What will you use ContextOS for most?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <RadioGroup
            value={answers.mainUseCase}
            onValueChange={(v: string) => setAnswers((prev) => ({ ...prev, mainUseCase: v }))}
          >
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="project-management" id="pm" />
              <Label htmlFor="pm">Project Management</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="client-communication" id="cc" />
              <Label htmlFor="cc">Client Communication</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="content-creation" id="content" />
              <Label htmlFor="content">Content Creation</Label>
            </div>
            <div className="flex items-center space-x-2">
              <RadioGroupItem value="all-in-one" id="all" />
              <Label htmlFor="all">All-in-one Workspace</Label>
            </div>
          </RadioGroup>
          <Button onClick={handleNext} disabled={!answers.mainUseCase} className="w-full">
            Next
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    )
  }

  if (step === "tools") {
    return (
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle>What tools are you currently using?</CardTitle>
          <p className="text-sm text-muted-foreground">Select all that apply</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-2">
            {["Notion", "ClickUp", "Trello", "Asana", "Slack", "Google Drive", "ChatGPT", "Other"].map(
              (tool) => (
                <div key={tool} className="flex items-center space-x-2">
                  <Checkbox
                    id={tool}
                    checked={answers.currentTools.includes(tool)}
                    onCheckedChange={() => handleToolToggle(tool)}
                  />
                  <Label htmlFor={tool} className="text-sm">
                    {tool}
                  </Label>
                </div>
              )
            )}
          </div>
          <Button onClick={handleComplete} disabled={isCompleting} className="w-full">
            {isCompleting ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4" />
            )}
            Create My Workspace
          </Button>
        </CardContent>
      </Card>
    )
  }

  if (step === "complete") {
    return (
      <Card className="max-w-md mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            Workspace Ready!
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Your workspace has been set up with a sample project and tasks.
          </p>
          <div className="rounded-md border p-3 text-sm">
            <p className="font-medium">Try these AI features:</p>
            <ul className="mt-2 space-y-1 text-muted-foreground">
              <li>1. Open your project and click &quot;AI Task Breakdown&quot;</li>
              <li>2. Open any note and click &quot;AI Summarize&quot;</li>
              <li>3. Check &quot;AI Insights&quot; on your dashboard</li>
            </ul>
          </div>
          <Button onClick={() => router.push("/dashboard")} className="w-full">
            Go to Dashboard
          </Button>
        </CardContent>
      </Card>
    )
  }

  return null
}
