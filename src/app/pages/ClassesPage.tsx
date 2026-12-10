import { ChevronRight, Plus } from 'lucide-react'
import { classes } from '../data/mockData'
import { PageHeading } from '../components/PageHeading'
import { Toolbar } from '../components/Toolbar'

export function ClassesPage({ setModal }: { setModal: (m: 'class') => void }) {
  return <>
    <PageHeading eyebrow="Estrutura académica" title="Turmas e classes" text="Organize cursos, classes, turmas e respetivos turnos." action={<button onClick={() => setModal('class')} className="primary-button"><Plus size={17} /> Nova turma</button>} />
    <Toolbar placeholder="Pesquisar turma, curso ou coordenador..." />
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {classes.map(c => <article key={c.name} className="card overflow-hidden"><div className="h-1" style={{ background: c.accent }} /><div className="p-5"><div className="flex items-start justify-between"><div><span className="rounded-md bg-[#f0f3f5] px-2 py-1 text-[10px] font-semibold text-[#687781]">{c.shift}</span><h3 className="mt-3 text-2xl font-semibold">{c.name}</h3><p className="mt-1 text-xs text-[#75818a]">{c.course}</p></div><button className="icon-button"><ChevronRight size={17} /></button></div><div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#edf0f2] pt-4 text-xs"><div><p className="text-[#929ba2]">Alunos</p><p className="mt-1 font-semibold">{c.students} matriculados</p></div><div><p className="text-[#929ba2]">Sala</p><p className="mt-1 font-semibold">{c.room}</p></div></div><div className="mt-4 flex items-center gap-2 rounded-xl bg-[#f7f9fa] px-3 py-2.5 text-[11px]"><div className="grid size-6 place-items-center rounded-full bg-[#dfe8ee] text-[9px] font-bold">MA</div><span className="text-[#7f8991]">Coord.</span><span className="font-medium">{c.coordinator}</span></div></div></article>)}
      <button onClick={() => setModal('class')} className="min-h-[260px] rounded-2xl border border-dashed border-[#cfd7dc] bg-white/40 text-[#72808a] transition hover:border-[#7890a3] hover:bg-white"><Plus className="mx-auto mb-3" size={24} /><span className="text-sm font-medium">Adicionar nova turma</span></button>
    </div>
  </>
}
