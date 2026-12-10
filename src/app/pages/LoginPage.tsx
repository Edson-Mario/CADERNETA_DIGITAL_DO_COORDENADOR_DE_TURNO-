import { FormEvent, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router'
import { Logo } from '../components/Logo'
import { Field } from '../components/Field'

export function LoginPage() {
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [profile, setProfile] = useState('Coordenador de turno')
  const [error, setError] = useState('')
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (password !== 'admin123') {
      setError('Palavra-passe incorreta. Use admin123 para a demonstração.')
      return
    }
    localStorage.setItem('caderneta-session', profile)
    navigate('/app/visao-geral')
  }
  return (
    <main className="min-h-screen bg-[#f5f7f8] p-4 lg:grid lg:grid-cols-[1.05fr_.95fr]">
      <section className="login-panel hidden overflow-hidden rounded-[28px] lg:flex lg:flex-col lg:justify-between">
        <div className="relative z-10 flex items-center gap-3 text-white">
          <Logo light />
          <div><p className="font-semibold leading-tight">Caderneta Digital</p><p className="text-xs text-white/65">Coordenação de turno</p></div>
        </div>
        <div className="relative z-10 max-w-xl pb-12">
          <div className="mb-7 h-px w-14 bg-white/50" />
          <h1 className="text-5xl font-semibold leading-[1.08] tracking-[-0.04em] text-white">A escola organizada.<br />Todos os dias.</h1>
          <p className="mt-6 max-w-md text-base leading-7 text-white/70">Uma plataforma segura para acompanhar alunos, coordenar turnos e tomar decisões com mais contexto.</p>
        </div>
        <p className="relative z-10 text-xs text-white/45">Ensino médio · Gestão escolar integrada</p>
      </section>
      <section className="flex min-h-[calc(100vh-2rem)] items-center justify-center px-4 py-12 sm:px-12">
        <div className="w-full max-w-[420px]">
          <div className="mb-10 flex items-center gap-3 lg:hidden"><Logo /><div><p className="font-semibold">Caderneta Digital</p><p className="text-xs text-slate-500">Coordenação de turno</p></div></div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[.18em] text-[#607c96]">Área reservada</p>
          <h2 className="text-[34px] font-semibold tracking-[-.035em] text-[#19242e]">Bem-vindo de volta</h2>
          <p className="mt-2 text-sm text-[#697680]">Introduza os seus dados para aceder à plataforma.</p>
          <form onSubmit={submit} className="mt-9 space-y-5">
            <Field label="Perfil de acesso">
              <select value={profile} onChange={(e) => setProfile(e.target.value)} className="input">
                <option>Coordenador de turno</option><option>Administrador</option><option>Direção pedagógica</option>
              </select>
            </Field>
            <Field label="Palavra-passe">
              <input value={password} onChange={(e) => { setPassword(e.target.value); setError('') }} type="password" className="input" placeholder="Introduza a sua palavra-passe" />
            </Field>
            {error && <p className="rounded-xl bg-[#f8eeee] px-4 py-3 text-sm text-[#9b5454]">{error}</p>}
            <button className="primary-button w-full justify-center py-3.5">Entrar na plataforma <ChevronRight size={17} /></button>
          </form>
          <div className="mt-6 flex items-center justify-between text-xs text-[#7d8790]">
            <label className="flex items-center gap-2"><input type="checkbox" className="accent-[#607c96]" /> Manter sessão iniciada</label>
            <button className="font-medium text-[#536f88]">Recuperar acesso</button>
          </div>
          <p className="mt-12 text-center text-xs text-[#9aa2a9]">Demonstração: palavra-passe <span className="font-semibold text-[#607c96]">admin123</span></p>
        </div>
      </section>
    </main>
  )
}
