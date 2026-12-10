import { ChevronRight, Plus } from 'lucide-react'
import { measures } from '../data/mockData'
import { PageHeading } from '../components/PageHeading'
import { Toolbar } from '../components/Toolbar'
import { MiniStat } from '../components/MiniStat'
import { Status } from '../components/Status'

export function FollowUpPage({ setModal }: { setModal: (m: 'contact' | 'meeting') => void }) {
  return <>
    <PageHeading eyebrow="Medidas aplicadas" title="Acompanhamento" text="Verifique o cumprimento das medidas e o contacto com os encarregados." action={<button onClick={() => setModal('meeting')} className="primary-button"><Plus size={17} /> Agendar reunião</button>} />
    <div className="mb-5 grid gap-4 sm:grid-cols-3"><MiniStat label="Medidas em curso" value="12" /><MiniStat label="Cumpridas no trimestre" value="27" /><MiniStat label="Encarregados por contactar" value="4" /></div>
    <Toolbar placeholder="Pesquisar aluno, medida ou turma..." />
    <section className="card overflow-hidden">
      <div className="overflow-x-auto"><table className="data-table"><thead><tr><th>Aluno</th><th>Medida aplicada</th><th>Prazo</th><th>Progresso</th><th>Encarregado</th><th /></tr></thead><tbody>
        {measures.map((m, i) => <tr key={m.student}><td><p className="font-medium">{m.student}</p><p className="text-[10px] text-[#8b959d]">{m.class} · OC-0{283 - i}</p></td><td><p>{m.measure}</p><Status value={m.status} /></td><td className="whitespace-nowrap text-[#6f7d86]">{m.due}</td><td><div className="flex min-w-28 items-center gap-2"><div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#e8edef]"><div className={`h-full rounded-full ${m.progress === 0 ? 'bg-[#b57870]' : 'bg-[#718e7d]'}`} style={{ width: `${Math.max(m.progress, 4)}%` }} /></div><span className="text-[10px] font-semibold">{m.progress}%</span></div></td><td><p className={`font-medium ${m.guardian === 'Por contactar' ? 'text-[#a36b63]' : 'text-[#587566]'}`}>{m.guardian}</p><p className="text-[10px] text-[#929ba2]">{m.contact}</p></td><td>{m.guardian === 'Por contactar' ? <button onClick={() => setModal('contact')} className="text-button">Contactar <ChevronRight size={14} /></button> : <button className="icon-button"><ChevronRight size={16} /></button>}</td></tr>)}
      </tbody></table></div>
    </section>
  </>
}
