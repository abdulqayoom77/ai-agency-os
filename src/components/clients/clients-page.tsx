import { getClients } from "@/lib/clients/actions"
import { ClientList } from "@/components/clients/client-list"

async function ClientsPage() {
  const result = await getClients()

  if (!result.success) {
    return (
      <div className="rounded-xl border border-dashed p-12 text-center">
        <p className="text-sm text-destructive">{result.error}</p>
      </div>
    )
  }

  return <ClientList clients={result.data as never[]} />
}

export { ClientsPage }
