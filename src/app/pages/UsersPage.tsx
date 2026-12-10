import { ChevronRight, Plus } from 'lucide-react'
import { PageHeading } from '../components/PageHeading'
import { Toolbar } from '../components/Toolbar'
import { Status } from '../components/Status'

export function UsersPage({ setModal }: { setModal: (m: 'user') => void }) {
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
