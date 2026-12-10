import { PageHeading } from '../components/PageHeading'
import { Field } from '../components/Field'

export function SettingsPage() {
  return <>
    <PageHeading eyebrow="Preferências" title="Configurações" text="Defina os dados da escola, turnos e regras da plataforma." />
    <div className="grid gap-6 xl:grid-cols-[1fr_.7fr]">
      <section className="card p-6"><h2 className="font-semibold">Dados da instituição</h2><p className="mt-1 text-xs text-[#849099]">Informações apresentadas nos registos e relatórios.</p><div className="mt-6 grid gap-5 sm:grid-cols-2"><Field label="Nome da escola"><input className="input" defaultValue="Escola do Ensino Médio Horizonte" /></Field><Field label="Código da instituição"><input className="input" defaultValue="EMH-2025-014" /></Field><Field label="Ano letivo"><input className="input" defaultValue="2024 / 2025" /></Field><Field label="Província"><input className="input" defaultValue="Luanda" /></Field></div><button className="primary-button mt-6">Guardar alterações</button></section>
      <section className="card p-6"><h2 className="font-semibold">Turnos ativos</h2><p className="mt-1 text-xs text-[#849099]">Configure os períodos de funcionamento.</p><div className="mt-5 space-y-3">{['Manhã · 07:30—12:30', 'Tarde · 13:00—17:45', 'Noite · 18:00—22:00'].map((t,i) => <label key={t} className="flex items-center justify-between rounded-xl border border-[#e6eaed] p-3 text-sm"><span>{t}</span><input type="checkbox" defaultChecked={i < 2} className="accent-[#607c96]" /></label>)}</div></section>
    </div>
  </>
}
