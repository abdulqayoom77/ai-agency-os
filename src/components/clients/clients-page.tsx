import { getClients } from "@/lib/clients/actions"
import { ClientList } from "@/components/clients/client-list"
import { Alert } from "@/components/shared/alert"

async function ClientsPage() {
  const result = await getClients()

  if (!result.success) {
    return <Alert variant="error">{result.error}</Alert>
  }

  return <ClientList clients={result.data as never[]} />
}

export { ClientsPage }
