import { ChevronRight, Plus } from 'lucide-react'
import type { Student } from '../types'
import { PageHeading } from '../components/PageHeading'
import { Toolbar } from '../components/Toolbar'
import { Avatar } from '../components/Avatar'

export function StudentsPage({ rows, setHistory, setModal }: { rows: Student[]; setHistory: (s: Student) => void; setModal: (m: 'student') => void }) {
  return <>
    <PageHeading eyebrow="Comunidade escolar" title="Alunos" text="Consulte dados, ocorrências, medidas e o histórico individual." action={<button onClick={() => setModal('student')} className="primary-button"><Plus size={17} /> Adicionar aluno</button>} />
    <Toolbar placeholder="Pesquisar por nome, número ou turma..." />
    <section className="card overflow-hidden"><div className="overflow-x-auto"><table className="data-table"><thead><tr><th>Aluno</th><th>Número</th><th>Turma</th><th>Curso</th><th>Turno</th><th>Ocorrências</th><th /></tr></thead><tbody>{rows.map(s => <tr key={s.id}><td><div className="flex items-center gap-3"><Avatar student={s} /><span className="font-medium">{s.name}</span></div></td><td className="text-[#7f8a92]">{s.id}</td><td>{s.class}</td><td className="text-[#66747e]">{s.course}</td><td><span className="tag">{s.shift}</span></td><td><span className={s.occurrences ? 'font-semibold text-[#9b625b]' : 'text-[#8c969d]'}>{s.occurrences}</span></td><td><button onClick={() => setHistory(s)} className="text-button">Ver histórico <ChevronRight size={14} /></button></td></tr>)}</tbody></table></div></section>
  </>
}
