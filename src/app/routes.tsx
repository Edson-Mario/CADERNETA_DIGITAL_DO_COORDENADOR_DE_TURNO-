import { FormEvent, ReactNode, useMemo, useState } from 'react'
import {
  AlertTriangle,
  ArrowLeft,
  Bell,
  BarChart3,
  BookOpen,
  CalendarDays,
  Check,
  CircleCheck,
  ChevronDown,
  ChevronRight,
  ClipboardList,
  Clock3,
  Download,
  FileText,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  Plus,
  MessageSquare,
  Search,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  UserCog,
  UsersRound,
  Users,
  X,
} from 'lucide-react'
import { createBrowserRouter, Navigate, useNavigate, useParams } from 'react-router'

type NavKey = 'visao-geral' | 'turmas' | 'alunos' | 'ocorrencias' | 'acompanhamento' | 'comunicacoes' | 'relatorios' | 'utilizadores' | 'configuracoes'

const navItems: { key: NavKey; label: string; icon: typeof LayoutDashboard }[] = [
  { key: 'visao-geral', label: 'Visão geral', icon: LayoutDashboard },
  { key: 'turmas', label: 'Turmas e classes', icon: GraduationCap },
  { key: 'alunos', label: 'Alunos', icon: Users },
  { key: 'ocorrencias', label: 'Ocorrências', icon: ClipboardList },
  { key: 'acompanhamento', label: 'Acompanhamento', icon: CircleCheck },
  { key: 'comunicacoes', label: 'Comunicações', icon: MessageSquare },
  { key: 'relatorios', label: 'Relatórios', icon: BarChart3 },
  { key: 'utilizadores', label: 'Utilizadores', icon: UserCog },
  { key: 'configuracoes', label: 'Configurações', icon: Settings },
]

const students = [
  { id: 'AL-2025-042', name: 'Adriana Manuel', initials: 'AM', class: '12ª A', course: 'Ciências Físicas', shift: 'Manhã', occurrences: 2, color: 'bg-[#e5eee9] text-[#3f6958]' },
  { id: 'AL-2025-083', name: 'Bruno António', initials: 'BA', class: '11ª B', course: 'Ciências Económicas', shift: 'Tarde', occurrences: 1, color: 'bg-[#e8eaf3] text-[#566083]' },
  { id: 'AL-2025-116', name: 'Carla Domingos', initials: 'CD', class: '10ª C', course: 'Ciências Humanas', shift: 'Manhã', occurrences: 0, color: 'bg-[#f1e9df] text-[#876948]' },
  { id: 'AL-2025-027', name: 'Dário Paulo', initials: 'DP', class: '12ª A', course: 'Ciências Físicas', shift: 'Manhã', occurrences: 3, color: 'bg-[#e9e5ef] text-[#68567d]' },
  { id: 'AL-2025-154', name: 'Elisa Mateus', initials: 'EM', class: '10ª A', course: 'Ciências Físicas', shift: 'Tarde', occurrences: 0, color: 'bg-[#e5edf0] text-[#4f6e78]' },
]

const occurrences = [
  { id: 'OC-0284', title: 'Discussão durante o intervalo', students: 'Adriana Manuel e mais 2', count: 3, class: '3 turmas', date: '14 Mar, 10:15', level: 'Moderada', status: 'Em acompanhamento' },
  { id: 'OC-0283', title: 'Perturbação na sala', students: 'Adriana Manuel e mais 2', count: 3, class: '12ª A', date: '13 Mar, 10:35', level: 'Moderada', status: 'Medida aplicada' },
  { id: 'OC-0282', title: 'Ausência não justificada', students: 'Bruno António', count: 1, class: '11ª B', date: '12 Mar, 14:20', level: 'Leve', status: 'Registada' },
  { id: 'OC-0281', title: 'Danos no material escolar', students: 'Mateus José e mais 1', count: 2, class: '10ª B', date: '11 Mar, 16:05', level: 'Grave', status: 'Encarregado notificado' },
]

const classes = [
  { name: '12ª A', course: 'Ciências Físicas', shift: 'Manhã', room: 'Sala 08', students: 32, coordinator: 'Marta Afonso', accent: '#607c96' },
  { name: '11ª B', course: 'Ciências Económicas', shift: 'Tarde', room: 'Sala 14', students: 29, coordinator: 'João Miguel', accent: '#728b7d' },
  { name: '10ª C', course: 'Ciências Humanas', shift: 'Manhã', room: 'Sala 03', students: 35, coordinator: 'Marta Afonso', accent: '#8e7f9b' },
  { name: '10ª A', course: 'Ciências Físicas', shift: 'Tarde', room: 'Sala 11', students: 31, coordinator: 'João Miguel', accent: '#9a866c' },
]

function LoginPage() {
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

function Logo({ light = false }: { light?: boolean }) {
  return <div className={`grid size-10 place-items-center rounded-xl ${light ? 'bg-white/12 text-white' : 'bg-[#607c96] text-white'}`}><BookOpen size={20} strokeWidth={1.8} /></div>
}

function Dashboard() {
  const { section = 'visao-geral' } = useParams()
  const navigate = useNavigate()
  const active = (navItems.some((n) => n.key === section) ? section : 'visao-geral') as NavKey
  const [mobileMenu, setMobileMenu] = useState(false)
  const [modal, setModal] = useState<'occurrence' | 'class' | 'user' | 'contact' | 'meeting' | 'student' | null>(null)
  const [studentList, setStudentList] = useState<typeof students>(() => {
    try {
      const stored = localStorage.getItem('caderneta-students')
      return stored ? JSON.parse(stored) : students
    } catch {
      return students
    }
  })
  const [historyStudent, setHistoryStudent] = useState<(typeof students)[0] | null>(null)
  const [toast, setToast] = useState('')
  const changeSection = (key: NavKey) => { navigate(`/app/${key}`); setMobileMenu(false) }
  const save = (message: string) => {
    setModal(null); setToast(message); window.setTimeout(() => setToast(''), 2800)
  }
  const addStudent = (student: (typeof students)[number]) => {
    if (studentList.some((existing) => existing.id.toLowerCase() === student.id.toLowerCase())) {
      return false
    }
    const updated = [student, ...studentList]
    setStudentList(updated)
    localStorage.setItem('caderneta-students', JSON.stringify(updated))
    save('Aluno adicionado com sucesso.')
    return true
  }
  const logout = () => { localStorage.removeItem('caderneta-session'); navigate('/') }
  return (
    <div className="min-h-screen bg-[#f5f7f8] text-[#24313b]">
      {mobileMenu && <button aria-label="Fechar menu" onClick={() => setMobileMenu(false)} className="fixed inset-0 z-30 bg-slate-900/25 lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-[252px] flex-col border-r border-[#e5e9ec] bg-white px-4 py-5 transition-transform lg:translate-x-0 ${mobileMenu ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center gap-3 px-2"><Logo /><div><p className="text-sm font-semibold">Caderneta Digital</p><p className="text-[10px] uppercase tracking-[.14em] text-[#8a949c]">Coordenação</p></div></div>
        <div className="mt-8 px-2 text-[10px] font-semibold uppercase tracking-[.16em] text-[#a0a8ae]">Gestão escolar</div>
        <nav className="mt-3 space-y-1">
          {navItems.map(({ key, label, icon: Icon }) => (
            <button key={key} onClick={() => changeSection(key)} className={`nav-item ${active === key ? 'nav-item-active' : ''}`}><Icon size={18} strokeWidth={1.8} />{label}</button>
          ))}
        </nav>
        <div className="mt-auto rounded-2xl border border-[#e4e9ed] bg-[#f7f9fa] p-3">
          <div className="flex items-center gap-3">
            <div className="grid size-9 place-items-center rounded-full bg-[#dfe8ee] text-xs font-semibold text-[#4d687e]">MA</div>
            <div className="min-w-0 flex-1"><p className="truncate text-xs font-semibold">Marta Afonso</p><p className="truncate text-[10px] text-[#7d8890]">Coordenadora · Manhã</p></div>
            <button onClick={logout} title="Terminar sessão" className="text-[#87919a] hover:text-[#526d84]"><LogOut size={16} /></button>
          </div>
        </div>
      </aside>
      <div className="lg:pl-[252px]">
        <header className="sticky top-0 z-20 flex h-[70px] items-center justify-between border-b border-[#e5e9ec] bg-white/95 px-5 backdrop-blur sm:px-8">
          <div className="flex items-center gap-3">
            <button onClick={() => setMobileMenu(true)} className="icon-button lg:hidden"><Menu size={20} /></button>
            <div><p className="text-sm font-semibold">{navItems.find(n => n.key === active)?.label}</p><p className="hidden text-[11px] text-[#8a949c] sm:block">Ano letivo 2024/2025 · 2º trimestre</p></div>
          </div>
          <div className="flex items-center gap-2">
            <button className="icon-button relative"><Bell size={18} /><span className="absolute right-2 top-2 size-1.5 rounded-full bg-[#a96d65]" /></button>
            <div className="hidden h-7 w-px bg-[#e5e9ec] sm:block" />
            <button className="hidden items-center gap-2 rounded-xl px-2 py-1.5 text-xs font-medium hover:bg-[#f5f7f8] sm:flex">Turno da manhã <ChevronDown size={14} /></button>
          </div>
        </header>
        <main className="mx-auto max-w-[1480px] p-5 sm:p-8">
          {active === 'visao-geral' && <Overview setModal={setModal} setHistory={setHistoryStudent} />}
          {active === 'turmas' && <Classes setModal={setModal} />}
          {active === 'alunos' && <Students rows={studentList} setModal={setModal} setHistory={setHistoryStudent} />}
          {active === 'ocorrencias' && <Occurrences setModal={setModal} />}
          {active === 'acompanhamento' && <FollowUp setModal={setModal} />}
          {active === 'comunicacoes' && <Communications setModal={setModal} />}
          {active === 'relatorios' && <Reports />}
          {active === 'utilizadores' && <UsersPage setModal={setModal} />}
          {active === 'configuracoes' && <SettingsPage />}
        </main>
      </div>
      {modal && <Modal type={modal} close={() => setModal(null)} save={save} addStudent={addStudent} />}
      {historyStudent && <History student={historyStudent} close={() => setHistoryStudent(null)} />}
      {toast && <div className="fixed bottom-6 right-6 z-[70] flex items-center gap-3 rounded-xl bg-[#25343f] px-4 py-3 text-sm text-white shadow-xl"><Check size={17} className="text-[#a9c8b8]" />{toast}</div>}
    </div>
  )
}

function PageHeading({ eyebrow, title, text, action }: { eyebrow: string; title: string; text: string; action?: ReactNode }) {
  return <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="mb-2 text-[10px] font-semibold uppercase tracking-[.18em] text-[#6c879e]">{eyebrow}</p><h1 className="text-[28px] font-semibold tracking-[-.035em] text-[#1e2b35]">{title}</h1><p className="mt-1 text-sm text-[#78838c]">{text}</p></div>{action}</div>
}

function Overview({ setModal, setHistory }: { setModal: (m: 'occurrence') => void; setHistory: (s: (typeof students)[0]) => void }) {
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

function Metric({ icon, label, value, note, warn }: { icon: ReactNode; label: string; value: string; note: string; warn?: boolean }) {
  return <div className="card p-5"><div className="flex items-start justify-between"><div className={`grid size-10 place-items-center rounded-xl ${warn ? 'bg-[#f3e9e7] text-[#9a625b]' : 'bg-[#e9eff3] text-[#5d788f]'}`}>{icon}</div><span className="text-[10px] text-[#9aa2a8]">Este trimestre</span></div><p className="mt-5 text-[11px] font-medium text-[#7d8890]">{label}</p><div className="mt-1 flex items-end justify-between"><p className="text-3xl font-semibold tracking-[-.04em]">{value}</p><p className="mb-1 text-[10px] text-[#8b959d]">{note}</p></div></div>
}

function Classes({ setModal }: { setModal: (m: 'class') => void }) {
  return <>
    <PageHeading eyebrow="Estrutura académica" title="Turmas e classes" text="Organize cursos, classes, turmas e respetivos turnos." action={<button onClick={() => setModal('class')} className="primary-button"><Plus size={17} /> Nova turma</button>} />
    <Toolbar placeholder="Pesquisar turma, curso ou coordenador..." />
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {classes.map(c => <article key={c.name} className="card overflow-hidden"><div className="h-1" style={{ background: c.accent }} /><div className="p-5"><div className="flex items-start justify-between"><div><span className="rounded-md bg-[#f0f3f5] px-2 py-1 text-[10px] font-semibold text-[#687781]">{c.shift}</span><h3 className="mt-3 text-2xl font-semibold">{c.name}</h3><p className="mt-1 text-xs text-[#75818a]">{c.course}</p></div><button className="icon-button"><ChevronRight size={17} /></button></div><div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#edf0f2] pt-4 text-xs"><div><p className="text-[#929ba2]">Alunos</p><p className="mt-1 font-semibold">{c.students} matriculados</p></div><div><p className="text-[#929ba2]">Sala</p><p className="mt-1 font-semibold">{c.room}</p></div></div><div className="mt-4 flex items-center gap-2 rounded-xl bg-[#f7f9fa] px-3 py-2.5 text-[11px]"><div className="grid size-6 place-items-center rounded-full bg-[#dfe8ee] text-[9px] font-bold">MA</div><span className="text-[#7f8991]">Coord.</span><span className="font-medium">{c.coordinator}</span></div></div></article>)}
      <button onClick={() => setModal('class')} className="min-h-[260px] rounded-2xl border border-dashed border-[#cfd7dc] bg-white/40 text-[#72808a] transition hover:border-[#7890a3] hover:bg-white"><Plus className="mx-auto mb-3" size={24} /><span className="text-sm font-medium">Adicionar nova turma</span></button>
    </div>
  </>
}

function Students({ rows, setHistory, setModal }: { rows: typeof students; setHistory: (s: (typeof students)[0]) => void; setModal: (m: 'student') => void }) {
  return <>
    <PageHeading eyebrow="Comunidade escolar" title="Alunos" text="Consulte dados, ocorrências, medidas e o histórico individual." action={<button onClick={() => setModal('student')} className="primary-button"><Plus size={17} /> Adicionar aluno</button>} />
    <Toolbar placeholder="Pesquisar por nome, número ou turma..." />
    <section className="card overflow-hidden"><div className="overflow-x-auto"><table className="data-table"><thead><tr><th>Aluno</th><th>Número</th><th>Turma</th><th>Curso</th><th>Turno</th><th>Ocorrências</th><th /></tr></thead><tbody>{rows.map(s => <tr key={s.id}><td><div className="flex items-center gap-3"><Avatar student={s} /><span className="font-medium">{s.name}</span></div></td><td className="text-[#7f8a92]">{s.id}</td><td>{s.class}</td><td className="text-[#66747e]">{s.course}</td><td><span className="tag">{s.shift}</span></td><td><span className={s.occurrences ? 'font-semibold text-[#9b625b]' : 'text-[#8c969d]'}>{s.occurrences}</span></td><td><button onClick={() => setHistory(s)} className="text-button">Ver histórico <ChevronRight size={14} /></button></td></tr>)}</tbody></table></div></section>
  </>
}

function Occurrences({ setModal }: { setModal: (m: 'occurrence') => void }) {
  return <>
    <PageHeading eyebrow="Acompanhamento disciplinar" title="Ocorrências" text="Registe situações, associe alunos e acompanhe as medidas aplicadas." action={<button onClick={() => setModal('occurrence')} className="primary-button"><Plus size={17} /> Nova ocorrência</button>} />
    <div className="mb-5 grid gap-4 sm:grid-cols-3"><MiniStat label="Total este trimestre" value="48" /><MiniStat label="Em acompanhamento" value="12" /><MiniStat label="Concluídas" value="36" /></div>
    <Toolbar placeholder="Pesquisar ocorrência ou aluno..." />
    <section className="card overflow-hidden"><div className="overflow-x-auto"><OccurrenceTable rows={occurrences} wide /></div></section>
  </>
}

const measures = [
  { student: 'Adriana Manuel', class: '12ª A', measure: 'Reflexão escrita e pedido de desculpas', due: '18 Mar 2025', progress: 100, status: 'Cumprida', guardian: 'Contactado', contact: '14 Mar, 11:40' },
  { student: 'Bruno António', class: '11ª B', measure: 'Plano de assiduidade', due: '21 Mar 2025', progress: 60, status: 'Em curso', guardian: 'Contactado', contact: '13 Mar, 15:10' },
  { student: 'Dário Paulo', class: '12ª A', measure: 'Acompanhamento semanal', due: '28 Mar 2025', progress: 25, status: 'Em curso', guardian: 'Por contactar', contact: '—' },
  { student: 'Mateus José', class: '10ª B', measure: 'Reposição do material danificado', due: '17 Mar 2025', progress: 0, status: 'Em atraso', guardian: 'Contactado', contact: '11 Mar, 17:20' },
]

function FollowUp({ setModal }: { setModal: (m: 'contact' | 'meeting') => void }) {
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

function Communications({ setModal }: { setModal: (m: 'contact' | 'meeting') => void }) {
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

function Reports() {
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

function OccurrenceTable({ rows, wide = false }: { rows: typeof occurrences; wide?: boolean }) {
  return <table className="data-table"><thead><tr><th>Ocorrência</th><th>Aluno(s)</th>{wide && <th>Turma</th>}<th>Data</th><th>Estado</th><th /></tr></thead><tbody>{rows.map(o => <tr key={o.id}><td><p className="font-medium">{o.title}</p><p className="mt-0.5 text-[10px] text-[#949da4]">{o.id} · {o.level}</p></td><td><p>{o.students}</p>{o.count > 1 && <p className="text-[10px] text-[#81909b]">{o.count} alunos associados</p>}</td>{wide && <td>{o.class}</td>}<td className="whitespace-nowrap text-[#71808a]">{o.date}</td><td><Status value={o.status} /></td><td><button className="icon-button"><ChevronRight size={16} /></button></td></tr>)}</tbody></table>
}

function UsersPage({ setModal }: { setModal: (m: 'user') => void }) {
  const users = [
    ['Marta Afonso', 'marta.afonso@escola.ao', 'Coordenadora', 'Manhã', 'Ativo'],
    ['João Miguel', 'joao.miguel@escola.ao', 'Coordenador', 'Tarde', 'Ativo'],
    ['Helena Costa', 'helena.costa@escola.ao', 'Direção pedagógica', 'Todos', 'Ativo'],
    ['Paulo Neto', 'paulo.neto@escola.ao', 'Coordenador', 'Noite', 'Pendente'],
  ]
  return <>
    <PageHeading eyebrow="Administração" title="Utilizadores e permissões" text="Controle o acesso dos coordenadores por perfil e turno." action={<button onClick={() => setModal('user')} className="primary-button"><Plus size={17} /> Novo utilizador</button>} />
    <Toolbar placeholder="Pesquisar utilizador..." />
    <section className="card overflow-hidden"><div className="overflow-x-auto"><table className="data-table"><thead><tr><th>Utilizador</th><th>Perfil</th><th>Turno atribuído</th><th>Estado</th><th>Permissões</th><th /></tr></thead><tbody>{users.map((u, i) => <tr key={u[1]}><td><div className="flex items-center gap-3"><div className="grid size-9 place-items-center rounded-full bg-[#e5ebef] text-[11px] font-semibold text-[#5b7386]">{u[0].split(' ').map(x => x[0]).join('').slice(0,2)}</div><div><p className="font-medium">{u[0]}</p><p className="text-[10px] text-[#8b959d]">{u[1]}</p></div></div></td><td>{u[2]}</td><td><span className="tag">{u[3]}</span></td><td><Status value={u[4]} /></td><td className="text-[#6f7d86]">{i === 2 ? 'Acesso total' : 'Gestão do turno'}</td><td><button className="icon-button"><ChevronRight size={16} /></button></td></tr>)}</tbody></table></div></section>
  </>
}

function SettingsPage() {
  return <>
    <PageHeading eyebrow="Preferências" title="Configurações" text="Defina os dados da escola, turnos e regras da plataforma." />
    <div className="grid gap-6 xl:grid-cols-[1fr_.7fr]">
      <section className="card p-6"><h2 className="font-semibold">Dados da instituição</h2><p className="mt-1 text-xs text-[#849099]">Informações apresentadas nos registos e relatórios.</p><div className="mt-6 grid gap-5 sm:grid-cols-2"><Field label="Nome da escola"><input className="input" defaultValue="Escola do Ensino Médio Horizonte" /></Field><Field label="Código da instituição"><input className="input" defaultValue="EMH-2025-014" /></Field><Field label="Ano letivo"><input className="input" defaultValue="2024 / 2025" /></Field><Field label="Província"><input className="input" defaultValue="Luanda" /></Field></div><button className="primary-button mt-6">Guardar alterações</button></section>
      <section className="card p-6"><h2 className="font-semibold">Turnos ativos</h2><p className="mt-1 text-xs text-[#849099]">Configure os períodos de funcionamento.</p><div className="mt-5 space-y-3">{['Manhã · 07:30—12:30', 'Tarde · 13:00—17:45', 'Noite · 18:00—22:00'].map((t,i) => <label key={t} className="flex items-center justify-between rounded-xl border border-[#e6eaed] p-3 text-sm"><span>{t}</span><input type="checkbox" defaultChecked={i < 2} className="accent-[#607c96]" /></label>)}</div></section>
    </div>
  </>
}

function Toolbar({ placeholder }: { placeholder: string }) {
  return <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-[#e5e9ec] bg-white p-3 sm:flex-row"><label className="relative flex-1"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9aa3aa]" /><input className="w-full rounded-xl bg-[#f7f9fa] py-2.5 pl-10 pr-4 text-xs outline-none ring-[#8399aa] placeholder:text-[#9ba4aa] focus:ring-1" placeholder={placeholder} /></label><button className="secondary-button"><SlidersHorizontal size={15} /> Filtrar</button></div>
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return <div className="card flex items-center justify-between p-4"><p className="text-xs text-[#77848d]">{label}</p><p className="text-xl font-semibold">{value}</p></div>
}

function Avatar({ student }: { student: (typeof students)[0] }) {
  return <div className={`grid size-9 shrink-0 place-items-center rounded-full text-[10px] font-semibold ${student.color}`}>{student.initials}</div>
}

function Status({ value }: { value: string }) {
  const warm = value.includes('acompanhamento') || value === 'Pendente'
  return <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-medium ${warm ? 'bg-[#f4ede2] text-[#896f50]' : 'bg-[#e8f0eb] text-[#527160]'}`}>{value}</span>
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="block"><span className="mb-2 block text-xs font-medium text-[#56646e]">{label}</span>{children}</label>
}

function Modal({ type, close, save, addStudent }: { type: 'occurrence' | 'class' | 'user' | 'contact' | 'meeting' | 'student'; close: () => void; save: (m: string) => void; addStudent: (student: (typeof students)[number]) => boolean }) {
  const [studentForm, setStudentForm] = useState({ name: '', id: '', class: '10ª A', course: 'Ciências Físicas', shift: 'Manhã' })
  const [studentError, setStudentError] = useState('')
  const config = {
    occurrence: { title: 'Registar ocorrência', subtitle: 'Associe um ou vários alunos ao mesmo registo.', button: 'Guardar ocorrência' },
    class: { title: 'Criar nova turma', subtitle: 'Defina a classe, o curso e o turno da turma.', button: 'Criar turma' },
    user: { title: 'Adicionar utilizador', subtitle: 'Atribua um perfil e limite o acesso por turno.', button: 'Criar utilizador' },
    contact: { title: 'Registar contacto', subtitle: 'Documente a comunicação com o encarregado de educação.', button: 'Guardar contacto' },
    meeting: { title: 'Agendar reunião', subtitle: 'Organize uma reunião de acompanhamento com todos os participantes.', button: 'Agendar reunião' },
    student: { title: 'Adicionar aluno', subtitle: 'Registe os dados académicos do novo aluno.', button: 'Adicionar aluno' },
  }[type]
  const submitStudent = () => {
    if (!studentForm.name.trim() || !studentForm.id.trim()) {
      setStudentError('Preencha o nome completo e o número do aluno.')
      return
    }
    const initials = studentForm.name.trim().split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase()
    const added = addStudent({
      ...studentForm,
      id: studentForm.id.toUpperCase(),
      initials,
      occurrences: 0,
      color: 'bg-[#e5edf0] text-[#4f6e78]',
    })
    if (!added) setStudentError('Já existe um aluno registado com este número.')
  }
  return <div className="fixed inset-0 z-50 grid place-items-center bg-[#17232d]/40 p-4 backdrop-blur-[2px]">
    <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
      <div className="flex items-start justify-between border-b border-[#e8ecee] p-5 sm:p-6"><div><h2 className="text-xl font-semibold tracking-[-.02em]">{config.title}</h2><p className="mt-1 text-xs text-[#7c8992]">{config.subtitle}</p></div><button onClick={close} className="icon-button"><X size={18} /></button></div>
      <div className="space-y-5 p-5 sm:p-6">
        {type === 'occurrence' && <>
          <div className="grid gap-4 sm:grid-cols-2"><Field label="Tipo de ocorrência"><select className="input"><option>Atraso recorrente</option><option>Perturbação na sala</option><option>Ausência não justificada</option><option>Outro</option></select></Field><Field label="Nível"><select className="input"><option>Leve</option><option>Moderada</option><option>Grave</option></select></Field></div>
          <div className="grid gap-4 sm:grid-cols-2"><Field label="Data e hora"><input className="input" type="datetime-local" /></Field><Field label="Local"><select className="input"><option>Intervalo · Pátio principal</option><option>Sala de aula</option><option>Corredor</option><option>Exterior da escola</option></select></Field></div>
          <Field label="Alunos associados"><div className="rounded-xl border border-[#dfe5e9] p-3"><div className="mb-3 flex gap-2"><span className="tag flex items-center gap-1">Adriana Manuel <X size={11} /></span><span className="tag flex items-center gap-1">Dário Paulo <X size={11} /></span></div><input className="w-full text-xs outline-none" placeholder="Pesquisar e adicionar outro aluno..." /></div></Field>
          <Field label="Testemunhas"><div className="rounded-xl border border-[#dfe5e9] p-3"><div className="mb-3 flex flex-wrap gap-2"><span className="tag flex items-center gap-1">Prof. Luís Mateus <X size={11} /></span><span className="tag flex items-center gap-1">Ana Paulo · Funcionária <X size={11} /></span></div><input className="w-full text-xs outline-none" placeholder="Adicionar professor, funcionário ou outra testemunha..." /></div></Field>
          <Field label="Descrição"><textarea className="input min-h-24 resize-none" placeholder="Descreva de forma objetiva o que aconteceu..." /></Field>
          <Field label="Medida aplicada"><select className="input"><option>A definir posteriormente</option><option>Advertência verbal</option><option>Contacto com encarregado</option><option>Plano de acompanhamento</option></select></Field>
        </>}
        {type === 'class' && <><div className="grid gap-4 sm:grid-cols-2"><Field label="Classe"><select className="input"><option>10ª Classe</option><option>11ª Classe</option><option>12ª Classe</option></select></Field><Field label="Identificação da turma"><input className="input" placeholder="Ex.: A" /></Field></div><Field label="Curso"><select className="input"><option>Ciências Físicas</option><option>Ciências Económicas</option><option>Ciências Humanas</option></select></Field><div className="grid gap-4 sm:grid-cols-2"><Field label="Turno"><select className="input"><option>Manhã</option><option>Tarde</option><option>Noite</option></select></Field><Field label="Sala"><input className="input" placeholder="Ex.: Sala 08" /></Field></div><Field label="Coordenador responsável"><select className="input"><option>Marta Afonso</option><option>João Miguel</option></select></Field></>}
        {type === 'user' && <><Field label="Nome completo"><input className="input" placeholder="Nome do coordenador" /></Field><Field label="E-mail institucional"><input type="email" className="input" placeholder="nome@escola.ao" /></Field><div className="grid gap-4 sm:grid-cols-2"><Field label="Perfil"><select className="input"><option>Coordenador</option><option>Direção pedagógica</option><option>Administrador</option></select></Field><Field label="Turno atribuído"><select className="input"><option>Manhã</option><option>Tarde</option><option>Noite</option><option>Todos</option></select></Field></div><div className="rounded-xl bg-[#f4f7f8] p-4"><p className="text-xs font-semibold">Permissões do perfil</p><p className="mt-1 text-[11px] leading-5 text-[#74818a]">Pode gerir alunos, turmas, ocorrências e medidas do turno atribuído.</p></div></>}
        {type === 'contact' && <><Field label="Aluno"><select className="input"><option>Dário Paulo · 12ª A</option><option>Adriana Manuel · 12ª A</option><option>Bruno António · 11ª B</option></select></Field><Field label="Encarregado de educação"><input className="input" defaultValue="António Paulo · Pai" /></Field><div className="grid gap-4 sm:grid-cols-2"><Field label="Meio de contacto"><select className="input"><option>Chamada telefónica</option><option>SMS</option><option>E-mail</option><option>Presencial</option></select></Field><Field label="Resultado"><select className="input"><option>Contactado com sucesso</option><option>Sem resposta</option><option>Mensagem deixada</option></select></Field></div><Field label="Resumo da comunicação"><textarea className="input min-h-24 resize-none" placeholder="Registe os assuntos tratados e os compromissos assumidos..." /></Field><label className="flex items-center gap-2 text-xs text-[#60707b]"><input type="checkbox" className="accent-[#607c96]" /> Agendar nova tentativa de contacto</label></>}
        {type === 'meeting' && <><Field label="Assunto"><input className="input" placeholder="Ex.: Acompanhamento da medida aplicada" /></Field><div className="grid gap-4 sm:grid-cols-2"><Field label="Data e hora"><input className="input" type="datetime-local" /></Field><Field label="Local"><input className="input" placeholder="Sala de coordenação" /></Field></div><Field label="Participantes"><div className="rounded-xl border border-[#dfe5e9] p-3"><div className="mb-3 flex flex-wrap gap-2"><span className="tag flex items-center gap-1">Coordenadora Marta <X size={11} /></span><span className="tag flex items-center gap-1">Encarregado <X size={11} /></span></div><input className="w-full text-xs outline-none" placeholder="Adicionar aluno, professor ou encarregado..." /></div></Field><Field label="Agenda e observações"><textarea className="input min-h-24 resize-none" placeholder="Indique os pontos a abordar na reunião..." /></Field></>}
        {type === 'student' && <>
          <Field label="Nome completo"><input autoFocus className="input" value={studentForm.name} onChange={(e) => { setStudentForm({ ...studentForm, name: e.target.value }); setStudentError('') }} placeholder="Ex.: Manuel António" /></Field>
          <Field label="Número do aluno"><input className="input" value={studentForm.id} onChange={(e) => { setStudentForm({ ...studentForm, id: e.target.value }); setStudentError('') }} placeholder="Ex.: AL-2025-186" /></Field>
          <div className="grid gap-4 sm:grid-cols-2"><Field label="Turma"><select className="input" value={studentForm.class} onChange={(e) => setStudentForm({ ...studentForm, class: e.target.value })}><option>10ª A</option><option>10ª B</option><option>10ª C</option><option>11ª A</option><option>11ª B</option><option>12ª A</option></select></Field><Field label="Turno"><select className="input" value={studentForm.shift} onChange={(e) => setStudentForm({ ...studentForm, shift: e.target.value })}><option>Manhã</option><option>Tarde</option><option>Noite</option></select></Field></div>
          <Field label="Curso"><select className="input" value={studentForm.course} onChange={(e) => setStudentForm({ ...studentForm, course: e.target.value })}><option>Ciências Físicas</option><option>Ciências Económicas</option><option>Ciências Humanas</option></select></Field>
          <div className="rounded-xl bg-[#f4f7f8] p-4"><p className="text-xs font-semibold">Encarregado de educação</p><p className="mt-1 text-[11px] leading-5 text-[#74818a]">Poderá associar os dados do encarregado no perfil do aluno após concluir este registo.</p></div>
          {studentError && <p className="rounded-xl bg-[#f8eeee] px-4 py-3 text-xs text-[#9b5454]">{studentError}</p>}
        </>}
      </div>
      <div className="flex justify-end gap-3 border-t border-[#e8ecee] p-5"><button onClick={close} className="secondary-button">Cancelar</button><button onClick={() => type === 'student' ? submitStudent() : save(type === 'occurrence' ? 'Ocorrência registada com sucesso.' : type === 'class' ? 'Nova turma criada com sucesso.' : type === 'user' ? 'Utilizador adicionado com sucesso.' : type === 'contact' ? 'Contacto registado com sucesso.' : 'Reunião agendada com sucesso.')} className="primary-button">{config.button}</button></div>
    </div>
  </div>
}

function History({ student, close }: { student: (typeof students)[0]; close: () => void }) {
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

export const router = createBrowserRouter([
  { path: '/', Component: LoginPage },
  { path: '/app', element: <Navigate to="/app/visao-geral" replace /> },
  { path: '/app/:section', Component: Dashboard },
  { path: '*', element: <Navigate to="/" replace /> },
])
