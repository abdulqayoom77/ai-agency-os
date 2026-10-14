"use client"

import { useState, useCallback } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Search,
  Loader2,
  FileText,
  FolderOpen,
  Users,
  ClipboardList,
  BookOpen,
} from "lucide-react"
import {
  searchWorkspace,
  type SearchResult,
  type SearchEntityType,
} from "@/lib/ai/actions/search"

const ENTITY_ICONS: Record<SearchEntityType, React.ReactNode> = {
  task: <ClipboardList className="h-4 w-4" />,
  project: <FolderOpen className="h-4 w-4" />,
  client: <Users className="h-4 w-4" />,
  note: <FileText className="h-4 w-4" />,
  knowledge: <BookOpen className="h-4 w-4" />,
}

const ENTITY_LABELS: Record<SearchEntityType, string> = {
  task: "Task",
  project: "Project",
  client: "Client",
  note: "Note",
  knowledge: "Knowledge",
}

export function AISearch() {
  const router = useRouter()
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<SearchResult[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = useCallback(async () => {
    if (!query.trim()) return

    setIsSearching(true)
    setHasSearched(true)

    try {
      const data = await searchWorkspace(query, { limit: 20 })
      setResults(data)
    } finally {
      setIsSearching(false)
    }
  }, [query])

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch()
    }
  }

  const handleResultClick = (result: SearchResult) => {
    if (result.url) {
      router.push(result.url)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-sm">
          <Search className="h-4 w-4" />
          Workspace Search
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <Input
            placeholder="Search tasks, projects, clients, notes..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <Button
            size="sm"
            onClick={handleSearch}
            disabled={isSearching || !query.trim()}
          >
            {isSearching ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Search className="h-4 w-4" />
            )}
          </Button>
        </div>

        {hasSearched && !isSearching && results.length === 0 && (
          <p className="text-sm text-muted-foreground">
            No results found for &quot;{query}&quot;
          </p>
        )}

        {results.length > 0 && (
          <div className="space-y-2">
            <div className="text-xs text-muted-foreground">
              {results.length} result{results.length === 1 ? "" : "s"}
            </div>
            <div className="max-h-80 space-y-1 overflow-y-auto">
              {results.map((result) => (
                <button
                  key={`${result.type}-${result.id}`}
                  className="flex w-full items-start gap-2 rounded-md border p-2 text-left text-sm hover:bg-accent"
                  onClick={() => handleResultClick(result)}
                >
                  <div className="mt-0.5 text-muted-foreground">
                    {ENTITY_ICONS[result.type]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium truncate">{result.title}</span>
                      <Badge variant="outline" className="text-[10px]">
                        {ENTITY_LABELS[result.type]}
                      </Badge>
                    </div>
                    {result.description && (
                      <p className="mt-0.5 text-xs text-muted-foreground truncate">
                        {result.description}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
