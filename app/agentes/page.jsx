import Marco from '../components/Marco'
import ListaAgentes from './ListaAgentes'
import { leerAgentes } from './leerAgentes'

// Se lee en cada visita y no en la compilación: los .md se editan a mano y un
// panel que muestre la versión del último build miente sin avisar.
export const dynamic = 'force-dynamic'

export default async function AgentesPage() {
  const { agentes, carpeta, error } = await leerAgentes()

  return (
    <Marco titulo="Agentes">
      <ListaAgentes agentes={agentes} carpeta={carpeta} error={error} />
    </Marco>
  )
}
