import type { ReactNode } from "react"

export const em = (c: ReactNode) => <em className="text-brasa">{c}</em>

const base = "inline-flex items-center justify-center rounded-full font-semibold transition-colors"
export const btnLava = `${base} min-h-[58px] px-8 bg-lava text-tinta hover:bg-ascua`
export const btnLinea = `${base} min-h-[56px] px-7 border border-roca text-hueso hover:border-ascua`

export function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`min-h-[52px] min-w-[76px] rounded-full border px-5 text-lg font-semibold transition-colors hover:border-ascua ${
        on ? "border-hueso bg-hueso text-tinta" : "border-roca text-hueso"
      }`}
    >
      {children}
    </button>
  )
}
