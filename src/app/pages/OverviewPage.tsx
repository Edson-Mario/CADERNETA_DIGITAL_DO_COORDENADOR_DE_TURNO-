import { AlertTriangle, CalendarDays, ChevronRight, Clock3, GraduationCap, Plus, ShieldCheck, SlidersHorizontal, Users } from 'lucide-react'
import type { Student } from '../types'
import { students, occurrences } from '../data/mockData'
import { PageHeading } from '../components/PageHeading'
import { Metric } from '../components/Metric'
import { OccurrenceTable } from '../components/OccurrenceTable'
import { Avatar } from '../components/Avatar'

export function OverviewPage({ setModal, setHistory }: { setModal: (m: 'occurrence') => void; setHistory: (s: Student) => void }) {
  return <>
    <PageHeading eyebrow="Sexta-feira, 14 de março" title="Bom dia, Marta." text="Aqui está o resumo do turno da manhã." action={<button onClick={() => setModal('occurrence')} className="primary-button"><Plus size={17} /> Registar ocorrência</button>} />
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Metric icon={<Users size={20} />} label="Alunos no turno" value="284" note="8 turmas ativas" />
      <Metric icon={<GraduationCap size={20} />} label="Turmas" value="8" note="3 cursos diferentes" />
      <Metric icon={<AlertTriangle size={20} />} label="Ocorrências abertas" value="12" note="+3 esta semana" warn />
      <Metric icon={<ShieldCheck size={20} />} label="Medidas aplicadas" value="27" note="92% acompanhadas" />
    </div>
    <div className="mt-6 grid gap-6 xl:grid-cols-[1.55fr_.85fr]">
      <section className="card">
        <div className="card-header"><div><h2>Ocorrências recentes</h2><p>Registos mais recentes deste turno</p></div><button className="text-button">Ver todas <ChevronRight size={14} /></button></div>
        <div className="overflow-x-auto"><OccurrenceTable rows={occurrences.slice(0, 3)} /></div>
      </section>
      <section className="card">
        <div className="card-header"><div><h2>Atividade por dia</h2><p>Ocorrências nos últimos 7 dias</p></div><button className="icon-button"><SlidersHorizontal size={16} /></button></div>
        <div className="flex h-[175px] items-end justify-between gap-3 px-2 pb-1 pt-6">
          {[35, 58, 28, 75, 48, 88, 42].map((h, i) => <div key={i} className="flex flex-1 flex-col items-center gap-2"><div style={{ height: `${h}%` }} className={`w-full max-w-8 rounded-t-md ${i === 5 ? 'bg-[#607c96]' : 'bg-[#dfe6eb]'}`} /><span className="text-[10px] text-[#89939b]">{['S', 'T', 'Q', 'Q', 'S', 'S', 'D'][i]}</span></div>)}
        </div>
      </section>
    </div>
    <div className="mt-6 grid gap-6 xl:grid-cols-[1.55fr_.85fr]">
      <section className="card">
        <div className="card-header"><div><h2>Alunos em acompanhamento</h2><p>Alunos com medidas ou ocorrências em aberto</p></div><button className="text-button">Consultar lista <ChevronRight size={14} /></button></div>
        <div className="divide-y divide-[#edf0f2]">
          {students.slice(0, 3).map(s => <button onClick={() => setHistory(s)} key={s.id} className="flex w-full items-center gap-3 py-3.5 text-left hover:bg-[#fafbfb]"><Avatar student={s} /><div className="min-w-0 flex-1"><p className="text-sm font-medium">{s.name}</p><p className="text-[11px] text-[#87919a]">{s.class} · {s.course}</p></div><span className="rounded-full bg-[#f3ece4] px-2.5 py-1 text-[10px] font-medium text-[#8a6d50]">{s.occurrences} ocorrência{s.occurrences !== 1 ? 's' : ''}</span><ChevronRight size={15} className="text-[#aab1b6]" /></button>)}
        </div>
      </section>
      <section className="rounded-2xl bg-[#526f87] p-6 text-white">
        <CalendarDays size={24} strokeWidth={1.7} className="text-white/75" />
        <p className="mt-7 text-[10px] uppercase tracking-[.16em] text-white/60">Próxima reunião</p>
        <h3 className="mt-2 text-lg font-semibold">Conselho de turma</h3>
        <p className="mt-1 text-sm text-white/65">12ª Classe · Turma A</p>
        <div className="mt-6 flex items-center gap-2 border-t border-white/15 pt-4 text-xs text-white/75"><Clock3 size={15} /> 18 de março · 14:30</div>
      </section>
    </div>
  </>
}
