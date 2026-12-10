import {
  BarChart3,
  CircleCheck,
  ClipboardList,
  GraduationCap,
  LayoutDashboard,
  MessageSquare,
  Settings,
  UserCog,
  Users,
} from 'lucide-react'
import type { NavKey } from '../types'

export const navItems: { key: NavKey; label: string; icon: typeof LayoutDashboard }[] = [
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
