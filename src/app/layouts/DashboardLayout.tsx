import { useState } from 'react'
import { Bell, ChevronDown, Check, LogOut, Menu } from 'lucide-react'
import { Navigate, useNavigate, useParams } from 'react-router'
import type { NavKey, Student } from '../types'
import { navItems } from '../constants/navigation'
import { students as initialStudents } from '../data/mockData'
import { Logo } from '../components/Logo'
import { Modal } from '../components/Modal'
import { HistoryDrawer } from '../components/HistoryDrawer'
import { OverviewPage } from '../pages/OverviewPage'
import { ClassesPage } from '../pages/ClassesPage'
import { StudentsPage } from '../pages/StudentsPage'
import { OccurrencesPage } from '../pages/OccurrencesPage'
import { FollowUpPage } from '../pages/FollowUpPage'
import { CommunicationsPage } from '../pages/CommunicationsPage'
import { ReportsPage } from '../pages/ReportsPage'
import { UsersPage } from '../pages/UsersPage'
import { SettingsPage } from '../pages/SettingsPage'

export function DashboardLayout() {
  const { section = 'visao-geral' } = useParams()
  const navigate = useNavigate()
  const active = (navItems.some((n) => n.key === section) ? section : 'visao-geral') as NavKey
  const [mobileMenu, setMobileMenu] = useState(false)
  const [modal, setModal] = useState<'occurrence' | 'class' | 'user' | 'contact' | 'meeting' | 'student' | null>(null)
  const [studentList, setStudentList] = useState<Student[]>(() => {
    try {
      const stored = localStorage.getItem('caderneta-students')
      return stored ? JSON.parse(stored) : initialStudents
    } catch {
      return students
    }
  })
  const [historyStudent, setHistoryStudent] = useState<Student | null>(null)
  const [toast, setToast] = useState('')
  const changeSection = (key: NavKey) => { navigate(`/app/${key}`); setMobileMenu(false) }
  const save = (message: string) => {
    setModal(null); setToast(message); window.setTimeout(() => setToast(''), 2800)
  }
  const addStudent = (student: Student) => {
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
          {active === 'visao-geral' && <OverviewPage setModal={setModal} setHistory={setHistoryStudent} />}
          {active === 'turmas' && <ClassesPage setModal={setModal} />}
          {active === 'alunos' && <StudentsPage rows={studentList} setModal={setModal} setHistory={setHistoryStudent} />}
          {active === 'ocorrencias' && <OccurrencesPage setModal={setModal} />}
          {active === 'acompanhamento' && <FollowUpPage setModal={setModal} />}
          {active === 'comunicacoes' && <CommunicationsPage setModal={setModal} />}
          {active === 'relatorios' && <ReportsPage />}
          {active === 'utilizadores' && <UsersPage setModal={setModal} />}
          {active === 'configuracoes' && <SettingsPage />}
        </main>
      </div>
      {modal && <Modal type={modal} close={() => setModal(null)} save={save} addStudent={addStudent} />}
      {historyStudent && <HistoryDrawer student={historyStudent} close={() => setHistoryStudent(null)} />}
      {toast && <div className="fixed bottom-6 right-6 z-[70] flex items-center gap-3 rounded-xl bg-[#25343f] px-4 py-3 text-sm text-white shadow-xl"><Check size={17} className="text-[#a9c8b8]" />{toast}</div>}
    </div>
  )
}
