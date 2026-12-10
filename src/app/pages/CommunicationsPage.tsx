import { CalendarDays, ChevronRight, MessageSquare } from 'lucide-react'
import { PageHeading } from '../components/PageHeading'

export function CommunicationsPage({ setModal }: { setModal: (m: 'contact' | 'meeting') => void }) {
  const communications = [
    { icon: MessageSquare, title: 'Contacto com encarregada de Adriana Manuel', detail: 'Chamada telefónica · Atendida', date: 'Hoje, 11:40', by: 'Marta Afonso' },
    { icon: CalendarDays, title: 'Reunião de acompanhamento · 12ª A', detail: 'Presencial · Sala de coordenação', date: '18 Mar, 14:30', by: '4 participantes' },
    { icon: MessageSquare, title: 'Contacto com encarregado de Bruno António', detail: 'Mensagem SMS · Entregue', date: 'Ontem, 15:10', by: 'Marta Afonso' },
    { icon: CalendarDays, title: 'Conselho disciplinar · Mateus José', detail: 'Presencial · Direção pedagógica', date: '20 Mar, 10:00', by: '6 participantes' },
  ]
  return <>
    <PageHeading eyebrow="Relação escola–família" title="Comunicações e reuniões" text="Centralize contactos com encarregados e reuniões de acompanhamento." action={<div className="flex gap-2"><button onClick={() => setModal('contact')} className="secondary-button"><MessageSquare size={16} /> Registar contacto</button><button onClick={() => setModal('meeting')} className="primary-button"><CalendarDays size={16} /> Nova reunião</button></div>} />
    <div className="grid gap-6 xl:grid-cols-[1.25fr_.75fr]">
      <section className="card"><div className="card-header"><div><h2>Atividade recente</h2><p>Contactos e reuniões registados</p></div><button className="text-button">Ver agenda <ChevronRight size={14} /></button></div><div className="divide-y divide-[#edf0f2] px-5">{communications.map(({ icon: Icon, ...c }) => <div key={c.title} className="flex items-center gap-4 py-4"><div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#eaf0f3] text-[#607c96]"><Icon size={18} /></div><div className="min-w-0 flex-1"><p className="truncate text-sm font-medium">{c.title}</p><p className="mt-0.5 text-[11px] text-[#859099]">{c.detail}</p></div><div className="text-right"><p className="text-[11px] font-medium">{c.date}</p><p className="text-[10px] text-[#929ba2]">{c.by}</p></div></div>)}</div></section>
      <section className="card p-5"><div className="flex items-center justify-between"><div><h2 className="text-sm font-semibold">Próximas reuniões</h2><p className="mt-1 text-[11px] text-[#8a959d]">Esta semana</p></div><CalendarDays size={20} className="text-[#6b859a]" /></div><div className="mt-5 space-y-3">{[['18', 'MAR', 'Conselho de turma', '12ª A · 14:30'], ['20', 'MAR', 'Reunião com encarregado', 'Mateus José · 10:00'], ['21', 'MAR', 'Acompanhamento semanal', 'Dário Paulo · 09:15']].map(r => <div key={r[2]} className="flex items-center gap-3 rounded-xl border border-[#e6eaed] p-3"><div className="grid size-11 shrink-0 place-items-center rounded-lg bg-[#f0f3f5] text-center"><div><p className="text-sm font-bold leading-none">{r[0]}</p><p className="mt-1 text-[8px] font-semibold text-[#73828c]">{r[1]}</p></div></div><div><p className="text-xs font-semibold">{r[2]}</p><p className="mt-1 text-[10px] text-[#859099]">{r[3]}</p></div></div>)}</div></section>
    </div>
  </>
}
