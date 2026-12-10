import { useMemo } from 'react'
import { ArrowLeft } from 'lucide-react'
import type { Student } from '../types'
import { Avatar } from './Avatar'
import { MiniStat } from './MiniStat'

export function HistoryDrawer({ student, close }: { student: Student; close: () => void }) {
  const timeline = useMemo(() => [
    { date: '14 Mar 2025', title: 'Atraso recorrente', text: 'Chegada após o início da primeira aula pela terceira vez.', type: 'Ocorrência' },
    { date: '14 Mar 2025', title: 'Contacto com encarregado', text: 'Encarregado informado e reunião agendada para acompanhamento.', type: 'Medida aplicada' },
    { date: '03 Fev 2025', title: 'Perturbação na sala', text: 'Registo efetuado pelo coordenador do turno.', type: 'Ocorrência' },
  ], [])
  return <div className="fixed inset-0 z-50 bg-[#17232d]/35 backdrop-blur-[1px]">
    <button aria-label="Fechar histórico" className="absolute inset-0" onClick={close} />
    <aside className="absolute inset-y-0 right-0 w-full max-w-xl overflow-y-auto bg-white shadow-2xl">
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#e7ebee] bg-white p-5"><button onClick={close} className="flex items-center gap-2 text-xs font-medium text-[#6f7e88]"><ArrowLeft size={16} /> Voltar</button><button className="secondary-button py-2">Exportar histórico</button></div>
      <div className="p-6 sm:p-8">
        <p className="text-[10px] font-semibold uppercase tracking-[.17em] text-[#6c879e]">Histórico individual</p>
        <div className="mt-5 flex items-center gap-4"><Avatar student={student} /><div><h2 className="text-2xl font-semibold">{student.name}</h2><p className="text-xs text-[#7e8991]">{student.id} · {student.class} · {student.shift}</p></div></div>
        <div className="mt-7 grid grid-cols-3 gap-3"><MiniStat label="Ocorrências" value={String(student.occurrences)} /><MiniStat label="Medidas" value={student.occurrences ? '2' : '0'} /><MiniStat label="Em aberto" value={student.occurrences ? '1' : '0'} /></div>
        <div className="mt-8 border-t border-[#e9edef] pt-7"><h3 className="text-sm font-semibold">Linha do tempo</h3>
          <div className="mt-6">
            {student.occurrences === 0 ? <div className="rounded-xl bg-[#f5f8f6] p-5 text-sm text-[#65766d]">Este aluno não possui ocorrências registadas.</div> : timeline.slice(0, student.occurrences + 1).map((item, i) => <div key={i} className="relative flex gap-4 pb-7 before:absolute before:bottom-0 before:left-[7px] before:top-4 before:w-px before:bg-[#dde4e8] last:before:hidden"><div className={`relative z-[1] mt-1 size-[15px] shrink-0 rounded-full border-[4px] border-white ${item.type === 'Ocorrência' ? 'bg-[#a56f68]' : 'bg-[#698b78]'}`} /><div><div className="flex flex-wrap items-center gap-2"><span className="text-[10px] font-medium text-[#8a959d]">{item.date}</span><span className="tag">{item.type}</span></div><h4 className="mt-2 text-sm font-semibold">{item.title}</h4><p className="mt-1 text-xs leading-5 text-[#76838c]">{item.text}</p></div></div>)}
          </div>
        </div>
      </div>
    </aside>
  </div>
}
