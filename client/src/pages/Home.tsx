/* MailPor design reminder: A contemporary editorial dispatch desk—data-led, calm, and sparingly signaled in Ember Coral. */
import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  Blocks,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Command,
  Copy,
  Download,
  FilePenLine,
  GripVertical,
  Inbox,
  LayoutTemplate,
  Link2,
  Mail,
  MoreHorizontal,
  MousePointer2,
  PenLine,
  Plus,
  Search,
  Send,
  Settings2,
  Sparkles,
  Users,
} from "lucide-react";

type View = "Overview" | "Campaigns" | "Subscribers" | "Templates";

const campaigns = [
  { name: "Spring collection — early access", audience: "New arrivals · 12,480", status: "Sent", detail: "Sent 12 May", open: "48.6%", tone: "sent" },
  { name: "Notes from the product desk", audience: "Product notes · 8,120", status: "Scheduled", detail: "Tomorrow, 09:00", open: "—", tone: "scheduled" },
  { name: "Weekend brief: inside the studio", audience: "Newsletter · 24,860", status: "Draft", detail: "Last edited 2h ago", open: "—", tone: "draft" },
];

const segments = [
  { name: "Engaged readers", description: "Opened any email in the last 30 days", subscribers: "14,860", growth: "+8.2%", color: "#f16f5c" },
  { name: "New subscribers", description: "Joined in the last 14 days", subscribers: "3,128", growth: "+12.4%", color: "#f4c9b9" },
  { name: "Likely to convert", description: "Clicked a product link twice", subscribers: "1,482", growth: "+4.8%", color: "#778a75" },
  { name: "Quiet audience", description: "No open in the last 90 days", subscribers: "8,921", growth: "−1.6%", color: "#c8c0b4" },
];

const templates = [
  { title: "The Sunday note", type: "Editorial", canvas: "bg-[#f4ded6]", accent: "bg-[#f16f5c]", lines: "bg-[#292927]" },
  { title: "Product arrival", type: "Commerce", canvas: "bg-[#e6e3d2]", accent: "bg-[#778a75]", lines: "bg-[#292927]" },
  { title: "A thoughtful update", type: "Announcement", canvas: "bg-[#dfe9e6]", accent: "bg-[#c66e51]", lines: "bg-[#292927]" },
];

const initialBlocks = ["Editorial heading", "Image & note", "Primary action"];

function BrandMark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <circle cx="11" cy="25" r="4.8" fill="#F16F5C" />
      <path d="M17.5 25C22.9 25 27.3 20.6 27.3 15.2" stroke="#292927" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M18.1 31C26.9 31 34 23.9 34 15.1" stroke="#F16F5C" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M14.9 18.1C16.9 18.1 18.6 16.5 18.6 14.5" stroke="#292927" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

function Sparkline({ color = "#F16F5C" }: { color?: string }) {
  return (
    <svg viewBox="0 0 114 34" className="h-9 w-[114px] overflow-visible" fill="none" aria-hidden="true">
      <path d="M2 27.5C11 27 12 19.5 20 20.5C26 21.3 28 24.7 34 23.5C40 22.3 41 15.6 48 16.8C55 18 56 13 64 15.2C71 17.5 74 7.5 81 11.5C88 15.5 89 8.2 96 7.2C101 6.6 104 4.6 112 2" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="112" cy="2" r="3.2" fill={color} />
    </svg>
  );
}

function AudienceOrbit() {
  return (
    <div className="relative h-[138px] overflow-hidden rounded-[20px] border border-[#e9e3da] bg-[#f8f5f0] subtle-grid">
      <span className="absolute left-[49%] top-[45%] h-8 w-8 rounded-full border-4 border-[#fffdfa] bg-[#f16f5c] shadow-[0_4px_10px_rgba(241,111,92,.25)]" />
      <span className="absolute left-[18%] top-[24%] h-3.5 w-3.5 rounded-full bg-[#292927]" />
      <span className="absolute left-[74%] top-[18%] h-4 w-4 rounded-full bg-[#f4c9b9]" />
      <span className="absolute bottom-[18%] left-[80%] h-3 w-3 rounded-full bg-[#778a75]" />
      <span className="absolute bottom-[17%] left-[27%] h-3 w-3 rounded-full bg-[#c66e51]" />
      <svg viewBox="0 0 300 138" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
        <path d="M63 39C91 18 116 27 149 75C179 118 217 101 239 29" stroke="#e3b5a9" strokeWidth="1.4" strokeDasharray="3 5" />
        <path d="M82 111C109 128 130 106 149 75C175 30 213 45 242 107" stroke="#b5beb2" strokeWidth="1.2" />
      </svg>
      <span className="absolute right-3 top-3 font-mono text-[9px] uppercase tracking-[0.13em] text-[#a0988e]">Audience map</span>
    </div>
  );
}

export default function Home() {
  const [activeView, setActiveView] = useState<View>("Overview");
  const [isComposerOpen, setIsComposerOpen] = useState(false);
  const [activeBlock, setActiveBlock] = useState("Editorial heading");
  const [blocks, setBlocks] = useState(initialBlocks);
  const [draggedBlock, setDraggedBlock] = useState<string | null>(null);
  const [selectedTemplate, setSelectedTemplate] = useState("The Sunday note");

  const progress = useMemo(() => Math.round((blocks.length / 5) * 100), [blocks.length]);

  const notify = (message: string) => toast(message, { duration: 2300 });

  const handleDrop = (target: string) => {
    if (!draggedBlock || draggedBlock === target) return;
    setBlocks((current) => {
      const from = current.indexOf(draggedBlock);
      const to = current.indexOf(target);
      const updated = [...current];
      updated.splice(from, 1);
      updated.splice(to, 0, draggedBlock);
      return updated;
    });
    setDraggedBlock(null);
    notify("Builder block repositioned");
  };

  const addBlock = () => {
    const next = `Content block ${blocks.length + 1}`;
    setBlocks((current) => [...current, next]);
    setActiveBlock(next);
    notify("A new content block has been added");
  };

  return (
    <div className="min-h-screen bg-[#f7f4ee] text-[#292927]">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <aside className="hidden w-[242px] shrink-0 border-r border-[#e4ddd3] bg-[#fbf9f5] px-4 py-6 lg:flex lg:flex-col">
          <div className="mb-11 flex items-center gap-2.5 px-2">
            <BrandMark size={32} />
            <span className="font-editorial text-[28px] leading-none tracking-[-0.045em]">Mail<span className="font-sans text-[22px] font-semibold tracking-[-0.075em]">Por</span></span>
          </div>

          <nav aria-label="Primary navigation" className="space-y-1">
            {[
              { label: "Overview", icon: BarChart3 },
              { label: "Campaigns", icon: Send },
              { label: "Subscribers", icon: Users },
              { label: "Templates", icon: LayoutTemplate },
            ].map(({ label, icon: Icon }) => (
              <button
                key={label}
                onClick={() => setActiveView(label as View)}
                className={`nav-item flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium ${activeView === label ? "bg-[#fee5df] text-[#9c3529]" : "text-[#68645d] hover:bg-[#f1ede7] hover:text-[#292927]"}`}
              >
                <Icon size={17} strokeWidth={activeView === label ? 2.3 : 1.8} />
                <span>{label}</span>
                {label === "Campaigns" && <span className="ml-auto rounded-full bg-[#f16f5c] px-1.5 py-0.5 font-mono text-[9px] text-white">3</span>}
              </button>
            ))}
          </nav>

          <div className="mt-8 border-t border-[#e8e1d8] pt-6">
            <p className="mb-2 px-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[#9c958c]">Workspace</p>
            <button onClick={() => notify("Reports are prepared for your next review")} className="nav-item flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[#68645d] hover:bg-[#f1ede7] hover:text-[#292927]">
              <FilePenLine size={17} strokeWidth={1.8} /> Reports
            </button>
            <button onClick={() => notify("Settings are available in the full MailPor workspace")} className="nav-item flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-[#68645d] hover:bg-[#f1ede7] hover:text-[#292927]">
              <Settings2 size={17} strokeWidth={1.8} /> Settings
            </button>
          </div>

          <div className="mt-auto rounded-2xl border border-[#e8e1d8] bg-[#fffdfa] p-3.5">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#918a81]">May sending</span>
              <span className="font-mono text-[10px] text-[#c15342]">68%</span>
            </div>
            <div className="mb-2 h-1.5 overflow-hidden rounded-full bg-[#eee9e1]"><div className="h-full w-[68%] rounded-full bg-[#f16f5c]" /></div>
            <p className="text-xs leading-relaxed text-[#7c766e]">13,640 sends remaining in your plan.</p>
          </div>
          <div className="mt-4 flex items-center gap-2.5 px-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#292927] text-xs font-semibold text-[#fffdfa]">N</div>
            <div className="min-w-0"><p className="truncate text-xs font-semibold">Noa Martins</p><p className="truncate text-[11px] text-[#888178]">Studio Poppy</p></div>
            <ChevronDown size={15} className="ml-auto text-[#888178]" />
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-4 py-4 sm:px-6 lg:px-9 lg:py-7">
          <header className="mb-7 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 lg:hidden">
              <BrandMark size={28} />
              <span className="font-editorial text-[25px] tracking-[-0.05em]">Mail<span className="font-sans text-[19px] font-semibold tracking-[-0.08em]">Por</span></span>
            </div>
            <div className="hidden items-center gap-2 rounded-xl border border-[#e5dfd7] bg-[#fffdfa] px-3 py-2 text-sm text-[#989087] shadow-sm md:flex">
              <Search size={15} />
              <span className="w-32">Search workspace</span>
              <span className="ml-5 rounded border border-[#ddd6cc] px-1.5 py-0.5 font-mono text-[9px]">⌘ K</span>
            </div>
            <div className="ml-auto flex items-center gap-2 sm:gap-3">
              <button onClick={() => notify("No new notifications") } aria-label="Notifications" className="pressable flex h-10 w-10 items-center justify-center rounded-xl border border-[#e5dfd7] bg-[#fffdfa] text-[#68645d] transition hover:border-[#cfc5b9] hover:text-[#292927]"><Bell size={17} /></button>
              <button onClick={() => setIsComposerOpen(true)} className="pressable inline-flex h-10 items-center gap-2 rounded-xl bg-[#292927] px-3.5 text-sm font-semibold text-[#fffdfa] shadow-[0_6px_16px_rgba(41,41,39,.16)] transition hover:bg-[#45433f] sm:px-4">
                <Plus size={17} /> <span className="hidden sm:inline">New campaign</span><span className="sm:hidden">New</span>
              </button>
            </div>
          </header>

          <section className="reveal mb-7 flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <p className="mb-2 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#918a81]"><span className="inline-block h-1.5 w-1.5 rounded-full bg-[#f16f5c]" /> Monday, 13 May</p>
              <h1 className="font-editorial text-[42px] leading-[0.96] tracking-[-0.055em] text-[#292927] sm:text-[52px]">A sharper read<br />on what landed.</h1>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-[#e7e0d7] bg-[#fffdfa] px-4 py-3 shadow-sm">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fee5df] text-[#bb4938]"><Sparkles size={16} /></div>
              <p className="text-sm leading-tight text-[#68645d]"><span className="font-semibold text-[#292927]">Good morning, Noa.</span><br />Your reader intent is up this week.</p>
              <ChevronRight size={16} className="text-[#aaa198]" />
            </div>
          </section>

          <section className="reveal reveal-delay-1 mb-6 grid gap-3 sm:grid-cols-3">
            {[
              { label: "Open rate", value: "46.8", suffix: "%", trend: "+5.7%", context: "vs. last 30 days", color: "#f16f5c" },
              { label: "Click rate", value: "8.24", suffix: "%", trend: "+1.2%", context: "vs. last 30 days", color: "#778a75" },
              { label: "Subscriber growth", value: "2,384", suffix: "", trend: "+12.4%", context: "new in May", color: "#c66e51" },
            ].map((metric) => (
              <article key={metric.label} className="metric-card paper-panel rounded-[22px] border border-[#e8e1d8] p-4 sm:p-5">
                <div className="mb-5 flex items-center justify-between"><span className="font-mono text-[10px] uppercase tracking-[0.13em] text-[#918a81]">{metric.label}</span><ArrowUpRight size={15} style={{ color: metric.color }} /></div>
                <div className="flex items-end justify-between gap-2"><div><p className="font-editorial text-[40px] leading-none tracking-[-0.055em]">{metric.value}<span className="font-sans text-[22px] font-medium">{metric.suffix}</span></p><p className="mt-2 text-xs text-[#8b837a]"><span style={{ color: metric.color }} className="font-semibold">{metric.trend}</span> {metric.context}</p></div><Sparkline color={metric.color} /></div>
              </article>
            ))}
          </section>

          <section className="reveal reveal-delay-2 mb-6 grid gap-6 2xl:grid-cols-[minmax(0,1.48fr)_minmax(320px,.78fr)]">
            <article className="paper-panel overflow-hidden rounded-[25px] border border-[#e8e1d8]">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#eee8df] px-5 pb-4 pt-5 sm:px-6">
                <div><p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#918a81]">Delivery pulse</p><h2 className="mt-1 font-editorial text-[27px] tracking-[-0.04em]">Campaign engagement</h2></div>
                <button onClick={() => notify("A detailed report would open here") } className="pressable flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-semibold text-[#68645d] transition hover:bg-[#f2eee8] hover:text-[#292927]">View report <ArrowUpRight size={14} /></button>
              </div>
              <div className="grid gap-5 p-5 sm:grid-cols-[1fr_144px] sm:p-6">
                <div className="min-w-0">
                  <div className="mb-2 flex items-baseline gap-2"><span className="text-sm font-semibold">18,452</span><span className="text-xs text-[#938b81]">delivered this month</span></div>
                  <svg className="h-[186px] w-full" viewBox="0 0 600 210" fill="none" aria-label="Line chart showing email engagement growing during the month" role="img">
                    <defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#F16F5C" stopOpacity=".21"/><stop offset="1" stopColor="#F16F5C" stopOpacity="0"/></linearGradient></defs>
                    {[34, 82, 130, 178].map((y) => <line key={y} x1="0" y1={y} x2="600" y2={y} stroke="#EAE3D9" strokeWidth="1" strokeDasharray="3 5" />)}
                    <path d="M0 173C25 168 33 129 66 136C95 142 108 158 139 150C172 141 179 108 213 115C248 123 264 83 298 104C327 122 346 96 376 103C409 111 416 50 450 62C479 72 490 49 520 51C551 54 565 22 600 28V210H0V173Z" fill="url(#area)" />
                    <path className="chart-line" d="M0 173C25 168 33 129 66 136C95 142 108 158 139 150C172 141 179 108 213 115C248 123 264 83 298 104C327 122 346 96 376 103C409 111 416 50 450 62C479 72 490 49 520 51C551 54 565 22 600 28" stroke="#F16F5C" strokeWidth="3.2" strokeLinecap="round" />
                    <circle cx="450" cy="62" r="5" fill="#F16F5C" stroke="#fffdfa" strokeWidth="3" />
                    <circle cx="600" cy="28" r="5" fill="#292927" stroke="#fffdfa" strokeWidth="3" />
                    <text x="0" y="205" fill="#9A9288" fontSize="11">May 1</text><text x="140" y="205" fill="#9A9288" fontSize="11">8</text><text x="287" y="205" fill="#9A9288" fontSize="11">15</text><text x="437" y="205" fill="#9A9288" fontSize="11">22</text><text x="564" y="205" fill="#9A9288" fontSize="11">29</text>
                  </svg>
                </div>
                <div className="rounded-[18px] bg-[#f5f0e9] p-4"><p className="font-mono text-[9px] uppercase tracking-[.13em] text-[#9a9288]">Best moment</p><p className="mt-3 font-editorial text-[24px] leading-[1.02] tracking-[-.04em]">Tuesday<br />at 9:30</p><div className="my-4 h-px bg-[#e2dbd1]" /><p className="text-xs leading-relaxed text-[#777067]">Readers stayed 18% longer with your Spring collection note.</p><button onClick={() => notify("The campaign builder is ready for your next note") } className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#ad4435]">Create a follow-up <ChevronRight size={14} /></button></div>
              </div>
            </article>

            <article className="paper-panel rounded-[25px] border border-[#e8e1d8] p-5 sm:p-6">
              <div className="mb-5 flex items-start justify-between"><div><p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#918a81]">Your audience</p><h2 className="mt-1 font-editorial text-[27px] tracking-[-0.04em]">Growing, thoughtfully.</h2></div><button onClick={() => setActiveView("Subscribers")} aria-label="View subscribers" className="pressable rounded-lg p-1.5 text-[#777067] hover:bg-[#f1ede7]"><MoreHorizontal size={18} /></button></div>
              <AudienceOrbit />
              <div className="mt-5 grid grid-cols-2 gap-3"><div><p className="font-editorial text-[28px] leading-none tracking-[-.04em]">48,920</p><p className="mt-1 text-xs text-[#837c73]">Total subscribers</p></div><div className="border-l border-[#e8e1d8] pl-4"><p className="font-editorial text-[28px] leading-none tracking-[-.04em]">73%</p><p className="mt-1 text-xs text-[#837c73]">Active audience</p></div></div>
              <button onClick={() => setActiveView("Subscribers")} className="pressable mt-5 flex w-full items-center justify-between rounded-xl border border-[#e5dfd7] px-3 py-2.5 text-sm font-semibold text-[#5f5a53] transition hover:border-[#d3c8bb] hover:bg-[#fbf9f5]">Review segments <ChevronRight size={16} /></button>
            </article>
          </section>

          <section className="reveal reveal-delay-3 mb-6 grid gap-6 xl:grid-cols-[minmax(0,1.1fr)_minmax(420px,.9fr)]">
            <article className="paper-panel overflow-hidden rounded-[25px] border border-[#e8e1d8]">
              <div className="flex items-start justify-between border-b border-[#eee8df] px-5 pb-4 pt-5 sm:px-6"><div><p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#918a81]">Campaign desk</p><h2 className="mt-1 font-editorial text-[27px] tracking-[-0.04em]">In motion</h2></div><button onClick={() => setActiveView("Campaigns")} className="pressable text-xs font-semibold text-[#ad4435]">All campaigns</button></div>
              <div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left"><thead><tr className="border-b border-[#f0ebe4] font-mono text-[9px] uppercase tracking-[.12em] text-[#a29a90]"><th className="px-5 py-3 font-medium sm:px-6">Campaign</th><th className="px-3 py-3 font-medium">Status</th><th className="px-3 py-3 font-medium">Open rate</th><th className="px-5 py-3 text-right font-medium sm:px-6"> </th></tr></thead><tbody>{campaigns.map((campaign) => <tr key={campaign.name} className="group border-b border-[#f2ede6] last:border-0 transition hover:bg-[#fcfaf7]"><td className="px-5 py-4 sm:px-6"><p className="text-sm font-semibold text-[#45413c]">{campaign.name}</p><p className="mt-1 text-xs text-[#918a81]">{campaign.audience}</p></td><td className="px-3 py-4"><span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-1 font-mono text-[9px] uppercase tracking-[.08em] ${campaign.tone === "sent" ? "bg-[#eef3ed] text-[#557052]" : campaign.tone === "scheduled" ? "bg-[#feece5] text-[#b44e3b]" : "bg-[#f0ece6] text-[#827a70]"}`}><span className={`h-1.5 w-1.5 rounded-full ${campaign.tone === "sent" ? "bg-[#778a75]" : campaign.tone === "scheduled" ? "bg-[#f16f5c]" : "bg-[#a29a90]"}`} />{campaign.status}</span><p className="mt-1.5 text-[11px] text-[#958d84]">{campaign.detail}</p></td><td className="px-3 py-4 font-editorial text-[21px] tracking-[-.03em] text-[#3e3a35]">{campaign.open}</td><td className="px-5 py-4 text-right sm:px-6"><button onClick={() => notify(`${campaign.name} opened`)} aria-label={`Open ${campaign.name}`} className="pressable rounded-lg p-1.5 text-[#a59d93] opacity-0 transition hover:bg-[#f1ede7] hover:text-[#292927] group-hover:opacity-100"><ChevronRight size={17} /></button></td></tr>)}</tbody></table></div>
            </article>

            <article className="paper-panel overflow-hidden rounded-[25px] border border-[#e8e1d8]">
              <div className="flex items-start justify-between border-b border-[#eee8df] px-5 pb-4 pt-5 sm:px-6"><div><p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#918a81]">Quick compose</p><h2 className="mt-1 font-editorial text-[27px] tracking-[-0.04em]">A note, in progress.</h2></div><button onClick={() => setIsComposerOpen(true)} className="pressable flex items-center gap-1.5 rounded-lg bg-[#fee5df] px-2.5 py-1.5 text-xs font-semibold text-[#a53e30]"><PenLine size={14} /> Edit</button></div>
              <div className="grid gap-4 p-5 sm:grid-cols-[.9fr_1.1fr] sm:p-6">
                <div className="rounded-[19px] border border-[#e9e2d9] bg-[#f7f2ec] p-3.5"><div className="mb-3 flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-[#f16f5c]"/><span className="h-1.5 w-1.5 rounded-full bg-[#e7b853]"/><span className="h-1.5 w-1.5 rounded-full bg-[#7f9b7b]"/></div><div className="rounded-[10px] bg-[#fffdfa] p-3 shadow-[0_8px_16px_rgba(41,41,39,.07)]"><span className="block h-2 w-10 rounded bg-[#f16f5c]"/><span className="mt-3 block h-2 w-full rounded bg-[#292927]"/><span className="mt-1.5 block h-2 w-5/6 rounded bg-[#292927]"/><span className="mt-4 block h-10 rounded bg-[#f5dbd4]"/><span className="mt-3 block h-1.5 w-full rounded bg-[#ded8d0]"/><span className="mt-1.5 block h-1.5 w-[78%] rounded bg-[#ded8d0]"/><span className="mt-4 block h-5 w-14 rounded bg-[#f16f5c]"/></div></div>
                <div className="flex flex-col"><p className="font-mono text-[9px] uppercase tracking-[.13em] text-[#918a81]">Current draft</p><h3 className="mt-2 font-editorial text-[24px] leading-[1.03] tracking-[-.04em]">Notes from the product desk</h3><p className="mt-2 text-xs leading-relaxed text-[#777067]">A weekly letter for the people who want the detail before the release.</p><div className="mt-auto pt-4"><div className="mb-2 flex justify-between font-mono text-[9px] uppercase tracking-[.11em] text-[#918a81]"><span>Ready to send</span><span>{progress}%</span></div><div className="h-1.5 overflow-hidden rounded-full bg-[#eee8df]"><div className="h-full rounded-full bg-[#f16f5c] transition-all" style={{ width: `${progress}%` }} /></div></div></div>
              </div>
            </article>
          </section>

          {(activeView === "Subscribers" || activeView === "Campaigns" || activeView === "Templates") && <section className="reveal mb-6 paper-panel rounded-[25px] border border-[#e8e1d8] p-5 sm:p-6"><div className="mb-5 flex items-end justify-between"><div><p className="font-mono text-[10px] uppercase tracking-[.14em] text-[#918a81]">{activeView} library</p><h2 className="mt-1 font-editorial text-[30px] tracking-[-.045em]">{activeView === "Subscribers" ? "Segments worth listening to." : activeView === "Templates" ? "Starting points with a point of view." : "Your campaign history."}</h2></div><button onClick={() => setActiveView("Overview")} className="pressable text-xs font-semibold text-[#ad4435]">Back to overview</button></div>{activeView === "Subscribers" && <div className="overflow-x-auto"><table className="w-full min-w-[680px]"><thead><tr className="border-b border-[#ebe4db] text-left font-mono text-[9px] uppercase tracking-[.12em] text-[#9c948b]"><th className="pb-3 font-medium">Segment</th><th className="pb-3 font-medium">Subscribers</th><th className="pb-3 font-medium">Growth</th><th className="pb-3 text-right font-medium"> </th></tr></thead><tbody>{segments.map((segment) => <tr key={segment.name} className="border-b border-[#f0ebe4] last:border-0"><td className="py-4"><div className="flex items-center gap-3"><span className="h-3 w-3 rounded-full" style={{ background: segment.color }} /><div><p className="text-sm font-semibold">{segment.name}</p><p className="mt-1 text-xs text-[#8a837a]">{segment.description}</p></div></div></td><td className="py-4 font-editorial text-[22px] tracking-[-.03em]">{segment.subscribers}</td><td className="py-4 text-sm font-semibold text-[#698066]">{segment.growth}</td><td className="py-4 text-right"><button onClick={() => notify(`${segment.name} segment selected`)} className="pressable rounded-lg px-2 py-1.5 text-xs font-semibold text-[#68645d] hover:bg-[#f1ede7]">View segment</button></td></tr>)}</tbody></table></div>}{activeView === "Campaigns" && <div className="grid gap-3 md:grid-cols-3">{campaigns.map((campaign) => <button key={campaign.name} onClick={() => notify(`${campaign.name} opened`)} className="pressable border border-[#e7e0d7] bg-[#fffdfa] p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md"><span className={`inline-flex rounded-full px-2 py-1 font-mono text-[9px] uppercase tracking-[.08em] ${campaign.tone === "sent" ? "bg-[#eef3ed] text-[#557052]" : campaign.tone === "scheduled" ? "bg-[#feece5] text-[#b44e3b]" : "bg-[#f0ece6] text-[#827a70]"}`}>{campaign.status}</span><p className="mt-6 font-editorial text-[23px] leading-tight tracking-[-.035em]">{campaign.name}</p><p className="mt-2 text-xs text-[#8a837a]">{campaign.detail} · {campaign.audience}</p></button>)}</div>}{activeView === "Templates" && <div className="grid gap-4 sm:grid-cols-3">{templates.map((template) => <button key={template.title} onClick={() => { setSelectedTemplate(template.title); notify(`${template.title} selected for your next campaign`); }} className={`template-card overflow-hidden border text-left ${selectedTemplate === template.title ? "border-[#f16f5c] ring-2 ring-[#f16f5c]/20" : "border-[#e8e1d8]"}`}><div className={`template-art relative h-36 p-5 ${template.canvas}`}><div className="relative mx-auto h-full max-w-[130px] bg-[#fffdfa] p-3 shadow-[0_7px_14px_rgba(41,41,39,.1)]"><div className={`h-1.5 w-8 ${template.accent}`} /><div className={`mt-3 h-2.5 w-full ${template.lines}`} /><div className={`mt-1.5 h-2.5 w-2/3 ${template.lines}`} /><div className={`mt-4 h-7 w-full ${template.accent} opacity-60`} /><div className={`mt-3 h-4 w-12 ${template.accent}`} /></div></div><div className="bg-[#fffdfa] p-3.5"><p className="font-semibold">{template.title}</p><p className="mt-1 text-xs text-[#8a837a]">{template.type}</p></div></button>)}</div>}</section>}

          <footer className="mb-3 mt-10 border-t border-[#e1dad0] pt-6 sm:mt-14">
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="font-mono text-[10px] uppercase tracking-[.14em] text-[#918a81]">Template library</p><h2 className="mt-1 font-editorial text-[32px] tracking-[-.045em]">A head start for the next note.</h2></div><button onClick={() => setActiveView("Templates")} className="pressable flex items-center gap-1.5 self-start text-sm font-semibold text-[#ad4435] sm:self-auto">Browse all templates <ArrowUpRight size={15} /></button></div>
            <div className="grid gap-3 sm:grid-cols-3">{templates.map((template) => <button key={template.title} onClick={() => { setSelectedTemplate(template.title); setIsComposerOpen(true); }} className="template-card overflow-hidden rounded-[19px] border border-[#e4ddd3] bg-[#fffdfa] text-left"><div className={`template-art relative h-[132px] p-5 ${template.canvas}`}><div className="relative mx-auto h-full max-w-[138px] rotate-[-1.5deg] bg-[#fffdfa] p-3 shadow-[0_8px_17px_rgba(41,41,39,.1)]"><div className={`h-1.5 w-8 ${template.accent}`} /><div className={`mt-3 h-2.5 w-full ${template.lines}`} /><div className={`mt-1.5 h-2.5 w-3/4 ${template.lines}`} /><div className={`mt-4 h-7 w-full ${template.accent} opacity-60`} /><div className={`mt-3 h-4 w-12 ${template.accent}`} /></div></div><div className="flex items-center justify-between p-3.5"><div><p className="text-sm font-semibold">{template.title}</p><p className="mt-0.5 text-xs text-[#8a837a]">{template.type}</p></div><ChevronRight size={16} className="text-[#a39b91]" /></div></button>)}</div>
            <div className="mt-10 flex flex-col gap-3 border-t border-[#e1dad0] py-5 text-xs text-[#8c847a] sm:flex-row sm:items-center sm:justify-between"><p>© 2025 MailPor. Better mail, with a little more signal.</p><div className="flex items-center gap-4"><button onClick={() => notify("Help centre would open here")} className="hover:text-[#292927]">Help centre</button><button onClick={() => notify("Privacy policy would open here")} className="hover:text-[#292927]">Privacy</button><button onClick={() => notify("System status is all clear")} className="hover:text-[#292927]">Status</button></div></div>
          </footer>
        </main>
      </div>

      {isComposerOpen && <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#292927]/25 p-3 backdrop-blur-[2px] sm:items-center sm:p-6"><div role="dialog" aria-modal="true" aria-label="Campaign builder" className="paper-panel w-full max-w-5xl overflow-hidden rounded-[26px] border border-[#e5ddd3] shadow-[0_28px_90px_rgba(41,41,39,.25)] reveal"><div className="flex items-center justify-between border-b border-[#e9e2d9] px-5 py-4 sm:px-6"><div className="flex items-center gap-3"><button onClick={() => setIsComposerOpen(false)} className="pressable rounded-lg p-1 text-[#7e766d] hover:bg-[#f1ede7]" aria-label="Close campaign builder">×</button><div><p className="font-mono text-[9px] uppercase tracking-[.14em] text-[#918a81]">Campaign builder</p><h2 className="font-editorial text-[23px] leading-none tracking-[-.04em]">Notes from the product desk</h2></div></div><div className="flex items-center gap-2"><button onClick={() => notify("A preview link has been copied") } className="pressable hidden items-center gap-1.5 rounded-lg border border-[#e0d8ce] px-2.5 py-1.5 text-xs font-semibold text-[#68645d] sm:flex"><Copy size={13} /> Preview</button><button onClick={() => { setIsComposerOpen(false); notify("Campaign scheduled for tomorrow at 09:00") }} className="pressable flex items-center gap-1.5 rounded-lg bg-[#f16f5c] px-3 py-1.5 text-xs font-semibold text-white shadow-sm"><CalendarDays size={13} /> Schedule</button></div></div><div className="grid max-h-[70vh] overflow-y-auto lg:grid-cols-[194px_minmax(0,1fr)_222px]"><section className="border-b border-[#e9e2d9] bg-[#faf7f2] p-4 lg:border-b-0 lg:border-r"><div className="mb-4 flex items-center justify-between"><p className="font-mono text-[9px] uppercase tracking-[.13em] text-[#918a81]">Content</p><button onClick={addBlock} className="pressable rounded-md bg-[#292927] p-1 text-[#fffdfa]" aria-label="Add content block"><Plus size={13} /></button></div><div className="space-y-1.5">{blocks.map((block) => <div key={block} draggable onDragStart={() => setDraggedBlock(block)} onDragOver={(event) => event.preventDefault()} onDrop={() => handleDrop(block)} onClick={() => setActiveBlock(block)} className={`group flex items-center gap-1.5 rounded-lg border px-2 py-2 text-xs transition ${activeBlock === block ? "border-[#f3b0a4] bg-[#fee8e2] text-[#973c2f]" : "border-transparent text-[#69635b] hover:border-[#e7dfd5] hover:bg-white"}`}><GripVertical size={13} className="text-[#b8afa4]"/><span className="truncate font-medium">{block}</span></div>)}</div><p className="mt-4 text-[11px] leading-relaxed text-[#948c82]">Drag a block to change the reading order.</p></section><section className="bg-[#f1ece4] p-5 sm:p-7"><div className="mx-auto max-w-[390px] shadow-[0_18px_36px_rgba(41,41,39,.13)]"><div className="flex h-7 items-center gap-1.5 bg-[#292927] px-3"><span className="h-1.5 w-1.5 rounded-full bg-[#f16f5c]"/><span className="h-1.5 w-1.5 rounded-full bg-[#e7b853]"/><span className="h-1.5 w-1.5 rounded-full bg-[#7f9b7b]"/></div><div className="bg-[#fffdfa] p-7 sm:p-9"><div className="mb-8 flex items-center gap-2"><BrandMark size={19}/><span className="font-editorial text-lg tracking-[-.04em]">MailPor</span></div><p className="font-mono text-[9px] uppercase tracking-[.17em] text-[#b44e3b]">Product notes — No. 08</p><h3 className="mt-3 font-editorial text-[35px] leading-[.95] tracking-[-.055em]">A little more room to make the right thing.</h3><div className="my-6 h-28 bg-[#f5ddd5] p-4"><div className="h-full border border-[#e38f7f] bg-[#fbeee9]"/></div><p className="text-sm leading-relaxed text-[#686159]">We are making the new release a little less busy, a little more useful, and better at holding the ideas that matter.</p><button onClick={() => notify("Link settings would open here") } className="mt-6 bg-[#f16f5c] px-4 py-2 text-xs font-bold text-white">Read the note</button><div className="mt-9 border-t border-[#eee7dd] pt-4 text-[10px] text-[#988f85]">Sent with care by Studio Poppy</div></div></div></section><section className="border-t border-[#e9e2d9] bg-[#faf7f2] p-4 lg:border-l lg:border-t-0"><p className="font-mono text-[9px] uppercase tracking-[.13em] text-[#918a81]">{activeBlock}</p><div className="mt-4 space-y-4"><label className="block text-xs font-semibold text-[#5e5850]">Spacing<input type="range" defaultValue="62" className="mt-2 w-full accent-[#f16f5c]" /></label><label className="block text-xs font-semibold text-[#5e5850]">Content width<select defaultValue="standard" className="mt-2 w-full rounded-lg border border-[#e1d9cf] bg-white px-2 py-2 text-xs font-normal"><option value="standard">Standard</option><option value="wide">Wide</option><option value="narrow">Narrow</option></select></label><button onClick={() => notify("Block styles copied") } className="pressable flex w-full items-center justify-center gap-1.5 rounded-lg border border-[#ded6cc] bg-[#fffdfa] px-3 py-2 text-xs font-semibold text-[#645e56]"><Copy size={13} /> Copy style</button><button onClick={() => { setBlocks(initialBlocks); setActiveBlock(initialBlocks[0]); notify("Builder reset to original blocks") }} className="pressable flex w-full items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#ae4738]"><Download size={13} /> Reset draft</button></div></section></div></div></div>}
    </div>
  );
}

