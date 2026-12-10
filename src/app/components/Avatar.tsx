import type { Student } from '../types'

export function Avatar({ student }: { student: Student }) {
  return <div className={`grid size-9 shrink-0 place-items-center rounded-full text-[10px] font-semibold ${student.color}`}>{student.initials}</div>
}
