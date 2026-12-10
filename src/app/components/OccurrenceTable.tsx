import { ChevronRight } from 'lucide-react'
import type { Occurrence } from '../types'
import { Status } from './Status'

export function OccurrenceTable({ rows, wide = false }: { rows: Occurrence[]; wide?: boolean }) {
  return <table className="data-table"><thead><tr><th>Ocorrência</th><th>Aluno(s)</th>{wide && <th>Turma</th>}<th>Data</th><th>Estado</th><th /></tr></thead><tbody>{rows.map(o => <tr key={o.id}><td><p className="font-medium">{o.title}</p><p className="mt-0.5 text-[10px] text-[#949da4]">{o.id} · {o.level}</p></td><td><p>{o.students}</p>{o.count > 1 && <p className="text-[10px] text-[#81909b]">{o.count} alunos associados</p>}</td>{wide && <td>{o.class}</td>}<td className="whitespace-nowrap text-[#71808a]">{o.date}</td><td><Status value={o.status} /></td><td><button className="icon-button"><ChevronRight size={16} /></button></td></tr>)}</tbody></table>
}
