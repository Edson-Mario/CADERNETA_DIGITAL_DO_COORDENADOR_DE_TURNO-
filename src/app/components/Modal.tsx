import { useState } from 'react'
import { X } from 'lucide-react'
import type { Student } from '../types'
import { Field } from './Field'

export function Modal({ type, close, save, addStudent }: { type: 'occurrence' | 'class' | 'user' | 'contact' | 'meeting' | 'student'; close: () => void; save: (m: string) => void; addStudent: (student: Student) => boolean }) {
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
