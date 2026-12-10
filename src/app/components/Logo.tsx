import { BookOpen } from 'lucide-react'

export function Logo({ light = false }: { light?: boolean }) {
  return <div className={`grid size-10 place-items-center rounded-xl ${light ? 'bg-white/12 text-white' : 'bg-[#607c96] text-white'}`}><BookOpen size={20} strokeWidth={1.8} /></div>
}
