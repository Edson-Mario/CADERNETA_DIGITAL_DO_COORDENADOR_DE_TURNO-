import { CircleCheck, Download, FileText, MessageSquare, SlidersHorizontal, UsersRound } from 'lucide-react'
import { PageHeading } from '../components/PageHeading'
import { Metric } from '../components/Metric'

export function ReportsPage() {
  const reportRows = [
    { class: '12ª A', students: 32, occurrences: 14, mild: 5, moderate: 8, serious: 1, closed: 11 },
    { class: '11ª B', students: 29, occurrences: 10, mild: 6, moderate: 3, serious: 1, closed: 8 },
    { class: '10ª C', students: 35, occurrences: 8, mild: 5, moderate: 3, serious: 0, closed: 7 },
    { class: '10ª A', students: 31, occurrences: 7, mild: 4, moderate: 2, serious: 1, closed: 6 },
    { class: '10ª B', students: 30, occurrences: 9, mild: 3, moderate: 4, serious: 2, closed: 4 },
  ]
  return <>
    <PageHeading eyebrow="Análise trimestral" title="Resumo por turma" text="2º trimestre · 06 de janeiro a 28 de março de 2025" action={<button className="primary-button"><Download size={16} /> Exportar relatório</button>} />
    <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"><Metric icon={<FileText size={20} />} label="Total de ocorrências" value="48" note="5 turmas" /><Metric icon={<UsersRound size={20} />} label="Alunos envolvidos" value="31" note="10,9% do turno" /><Metric icon={<CircleCheck size={20} />} label="Casos concluídos" value="36" note="75% do total" /><Metric icon={<MessageSquare size={20} />} label="Contactos realizados" value="42" note="87,5% dos casos" /></div>
    <div className="grid gap-6 xl:grid-cols-[.8fr_1.2fr]">
      <section className="card p-5"><div className="flex items-start justify-between"><div><h2 className="text-sm font-semibold">Ocorrências por turma</h2><p className="mt-1 text-[11px] text-[#8b959d]">Distribuição no trimestre</p></div><span className="tag">2º trimestre</span></div><div className="mt-7 space-y-5">{reportRows.map((r, i) => <div key={r.class}><div className="mb-2 flex justify-between text-xs"><span className="font-medium">{r.class}</span><span className="font-semibold">{r.occurrences}</span></div><div className="h-2 overflow-hidden rounded-full bg-[#edf1f3]"><div className="h-full rounded-full bg-[#6c879e]" style={{ width: `${(r.occurrences / 14) * 100}%`, opacity: 1 - i * .1 }} /></div></div>)}</div></section>
      <section className="card overflow-hidden"><div className="card-header"><div><h2>Detalhe por turma</h2><p>Classificação e estado das ocorrências</p></div><button className="secondary-button py-2"><SlidersHorizontal size={14} /> Filtrar</button></div><div className="overflow-x-auto"><table className="data-table"><thead><tr><th>Turma</th><th>Alunos</th><th>Leves</th><th>Moderadas</th><th>Graves</th><th>Concluídas</th><th>Total</th></tr></thead><tbody>{reportRows.map(r => <tr key={r.class}><td className="font-semibold">{r.class}</td><td>{r.students}</td><td>{r.mild}</td><td>{r.moderate}</td><td className={r.serious > 1 ? 'font-semibold text-[#a36b63]' : ''}>{r.serious}</td><td><span className="text-[#587566]">{r.closed}</span></td><td><span className="rounded-md bg-[#eaf0f3] px-2 py-1 font-semibold text-[#587289]">{r.occurrences}</span></td></tr>)}</tbody></table></div></section>
    </div>
  </>
}
