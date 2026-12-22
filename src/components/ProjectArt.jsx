import { Bot, CheckCircle2, Landmark, Languages, Sparkles } from 'lucide-react'

// Illustrated previews for projects that have no live site to screenshot.

function YojnaArt() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#ff9a3c] via-[#ffd8b0] to-[#bfe6c4]">
      <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/30" />
      <div className="absolute -bottom-12 -left-8 h-36 w-36 rounded-full bg-white/25" />

      {/* Main card */}
      <div className="absolute top-[14%] left-[8%] w-[58%] rounded-xl bg-white p-[5%] shadow-lg">
        <div className="flex items-center gap-1.5">
          <span className="grid h-6 w-6 place-items-center rounded-md bg-brand text-white">
            <Landmark className="h-3.5 w-3.5" />
          </span>
          <span className="font-heading text-[11px] font-bold text-ink">Yojna Mitra</span>
        </div>
        <div className="mt-2.5 space-y-1.5">
          {['w-[85%]', 'w-[70%]', 'w-[78%]'].map((w, i) => (
            <div key={i} className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-500" />
              <div className={`h-1.5 rounded bg-zinc-200 ${w}`} />
            </div>
          ))}
        </div>
        <div className="mt-2.5 rounded-md bg-emerald-50 px-2 py-1 text-[9px] font-semibold text-emerald-700">
          3 schemes matched
        </div>
      </div>

      {/* Chat bubble */}
      <div className="absolute right-[6%] bottom-[14%] flex w-[44%] items-start gap-1.5 rounded-xl bg-ink p-2 shadow-xl">
        <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brand text-white">
          <Bot className="h-3 w-3" />
        </span>
        <div className="w-full space-y-1 pt-0.5">
          <div className="h-1.5 w-[90%] rounded bg-white/70" />
          <div className="h-1.5 w-[60%] rounded bg-white/40" />
        </div>
      </div>

      {/* Language chip */}
      <div className="absolute top-[10%] right-[7%] flex items-center gap-1 rounded-full bg-white/90 px-2 py-1 text-[9px] font-bold text-ink shadow">
        <Languages className="h-3 w-3 text-brand" /> हिंदी / EN
      </div>
    </div>
  )
}

function SummarizerArt() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-gradient-to-br from-[#2a2a2e] to-[#141414]">
      <div className="absolute -top-16 -right-10 h-44 w-44 rounded-full bg-brand/25 blur-2xl" />
      {/* Browser window */}
      <div className="absolute top-[12%] left-[7%] w-[52%] rounded-lg bg-white shadow-xl">
        <div className="flex gap-1 border-b border-zinc-100 px-2 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        </div>
        <div className="space-y-1 p-2">
          {[95, 88, 92, 70, 90, 84, 60].map((w, i) => (
            <div key={i} className="h-1 rounded bg-zinc-200" style={{ width: `${w}%` }} />
          ))}
        </div>
      </div>
      {/* Summary popup */}
      <div className="absolute right-[7%] bottom-[12%] w-[46%] rounded-lg border border-brand/40 bg-white p-2 shadow-2xl">
        <div className="flex items-center gap-1 text-[9px] font-bold text-brand">
          <Sparkles className="h-3 w-3" /> Summary
        </div>
        <div className="mt-1.5 space-y-1">
          {[90, 75, 82].map((w, i) => (
            <div key={i} className="flex items-center gap-1">
              <span className="h-1 w-1 rounded-full bg-brand" />
              <div className="h-1 rounded bg-zinc-300" style={{ width: `${w}%` }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function ProjectArt({ type }) {
  if (type === 'yojna') return <YojnaArt />
  if (type === 'summarizer') return <SummarizerArt />
  return null
}
