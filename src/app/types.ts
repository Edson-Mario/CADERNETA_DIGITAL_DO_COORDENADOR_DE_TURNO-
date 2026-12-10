export type NavKey = 'visao-geral' | 'turmas' | 'alunos' | 'ocorrencias' | 'acompanhamento' | 'comunicacoes' | 'relatorios' | 'utilizadores' | 'configuracoes'

export type Student = {
  id: string
  name: string
  initials: string
  class: string
  course: string
  shift: string
  occurrences: number
  color: string
}

export type Occurrence = {
  id: string
  title: string
  students: string
  count: number
  class: string
  date: string
  level: string
  status: string
}

export type ClassItem = {
  name: string
  course: string
  shift: string
  room: string
  students: number
  coordinator: string
  accent: string
}

export type Measure = {
  student: string
  class: string
  measure: string
  due: string
  progress: number
  status: string
  guardian: string
  contact: string
}
