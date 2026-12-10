import { Search, SlidersHorizontal } from 'lucide-react'

export function Toolbar({ placeholder }: { placeholder: string }) {
  return <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-[#e5e9ec] bg-white p-3 sm:flex-row"><label className="relative flex-1"><Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9aa3aa]" /><input className="w-full rounded-xl bg-[#f7f9fa] py-2.5 pl-10 pr-4 text-xs outline-none ring-[#8399aa] placeholder:text-[#9ba4aa] focus:ring-1" placeholder={placeholder} /></label><button className="secondary-button"><SlidersHorizontal size={15} /> Filtrar</button></div>
}
