import type { ReactNode } from 'react'

export function PageHeading({ eyebrow, title, text, action }: { eyebrow: string; title: string; text: string; action?: ReactNode }) {
  return <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><p className="mb-2 text-[10px] font-semibold uppercase tracking-[.18em] text-[#6c879e]">{eyebrow}</p><h1 className="text-[28px] font-semibold tracking-[-.035em] text-[#1e2b35]">{title}</h1><p className="mt-1 text-sm text-[#78838c]">{text}</p></div>{action}</div>
}
