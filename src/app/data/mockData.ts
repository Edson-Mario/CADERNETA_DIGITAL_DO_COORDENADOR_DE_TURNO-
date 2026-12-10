import type { ClassItem, Measure, Occurrence, Student } from '../types'

export const students: Student[] = [
  { id: 'AL-2025-042', name: 'Adriana Manuel', initials: 'AM', class: '12ª A', course: 'Ciências Físicas', shift: 'Manhã', occurrences: 2, color: 'bg-[#e5eee9] text-[#3f6958]' },
  { id: 'AL-2025-083', name: 'Bruno António', initials: 'BA', class: '11ª B', course: 'Ciências Económicas', shift: 'Tarde', occurrences: 1, color: 'bg-[#e8eaf3] text-[#566083]' },
  { id: 'AL-2025-116', name: 'Carla Domingos', initials: 'CD', class: '10ª C', course: 'Ciências Humanas', shift: 'Manhã', occurrences: 0, color: 'bg-[#f1e9df] text-[#876948]' },
  { id: 'AL-2025-027', name: 'Dário Paulo', initials: 'DP', class: '12ª A', course: 'Ciências Físicas', shift: 'Manhã', occurrences: 3, color: 'bg-[#e9e5ef] text-[#68567d]' },
  { id: 'AL-2025-154', name: 'Elisa Mateus', initials: 'EM', class: '10ª A', course: 'Ciências Físicas', shift: 'Tarde', occurrences: 0, color: 'bg-[#e5edf0] text-[#4f6e78]' },
]

export const occurrences: Occurrence[] = [
  { id: 'OC-0284', title: 'Discussão durante o intervalo', students: 'Adriana Manuel e mais 2', count: 3, class: '3 turmas', date: '14 Mar, 10:15', level: 'Moderada', status: 'Em acompanhamento' },
  { id: 'OC-0283', title: 'Perturbação na sala', students: 'Adriana Manuel e mais 2', count: 3, class: '12ª A', date: '13 Mar, 10:35', level: 'Moderada', status: 'Medida aplicada' },
  { id: 'OC-0282', title: 'Ausência não justificada', students: 'Bruno António', count: 1, class: '11ª B', date: '12 Mar, 14:20', level: 'Leve', status: 'Registada' },
  { id: 'OC-0281', title: 'Danos no material escolar', students: 'Mateus José e mais 1', count: 2, class: '10ª B', date: '11 Mar, 16:05', level: 'Grave', status: 'Encarregado notificado' },
]

export const classes: ClassItem[] = [
  { name: '12ª A', course: 'Ciências Físicas', shift: 'Manhã', room: 'Sala 08', students: 32, coordinator: 'Marta Afonso', accent: '#607c96' },
  { name: '11ª B', course: 'Ciências Económicas', shift: 'Tarde', room: 'Sala 14', students: 29, coordinator: 'João Miguel', accent: '#728b7d' },
  { name: '10ª C', course: 'Ciências Humanas', shift: 'Manhã', room: 'Sala 03', students: 35, coordinator: 'Marta Afonso', accent: '#8e7f9b' },
  { name: '10ª A', course: 'Ciências Físicas', shift: 'Tarde', room: 'Sala 11', students: 31, coordinator: 'João Miguel', accent: '#9a866c' },
]

export const measures: Measure[] = [
  { student: 'Adriana Manuel', class: '12ª A', measure: 'Reflexão escrita e pedido de desculpas', due: '18 Mar 2025', progress: 100, status: 'Cumprida', guardian: 'Contactado', contact: '14 Mar, 11:40' },
  { student: 'Bruno António', class: '11ª B', measure: 'Plano de assiduidade', due: '21 Mar 2025', progress: 60, status: 'Em curso', guardian: 'Contactado', contact: '13 Mar, 15:10' },
  { student: 'Dário Paulo', class: '12ª A', measure: 'Acompanhamento semanal', due: '28 Mar 2025', progress: 25, status: 'Em curso', guardian: 'Por contactar', contact: '—' },
  { student: 'Mateus José', class: '10ª B', measure: 'Reposição do material danificado', due: '17 Mar 2025', progress: 0, status: 'Em atraso', guardian: 'Contactado', contact: '11 Mar, 17:20' },
]
