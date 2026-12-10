import { Plus } from 'lucide-react'
import { occurrences } from '../data/mockData'
import { PageHeading } from '../components/PageHeading'
import { Toolbar } from '../components/Toolbar'
import { MiniStat } from '../components/MiniStat'
import { OccurrenceTable } from '../components/OccurrenceTable'

export function OccurrencesPage({ setModal }: { setModal: (m: 'occurrence') => void }) {
  return <>
    <PageHeading eyebrow="Acompanhamento disciplinar" title="Ocorrências" text="Registe situações, associe alunos e acompanhe as medidas aplicadas." action={<button onClick={() => setModal('occurrence')} className="primary-button"><Plus size={17} /> Nova ocorrência</button>} />
    <div className="mb-5 grid gap-4 sm:grid-cols-3"><MiniStat label="Total este trimestre" value="48" /><MiniStat label="Em acompanhamento" value="12" /><MiniStat label="Concluídas" value="36" /></div>
    <Toolbar placeholder="Pesquisar ocorrência ou aluno..." />
    <section className="card overflow-hidden"><div className="overflow-x-auto"><OccurrenceTable rows={occurrences} wide /></div></section>
  </>
}
