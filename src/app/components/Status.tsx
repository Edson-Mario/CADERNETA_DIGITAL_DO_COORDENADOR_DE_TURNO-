export function Status({ value }: { value: string }) {
  const warm = value.includes('acompanhamento') || value === 'Pendente'
  return <span className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-medium ${warm ? 'bg-[#f4ede2] text-[#896f50]' : 'bg-[#e8f0eb] text-[#527160]'}`}>{value}</span>
}
