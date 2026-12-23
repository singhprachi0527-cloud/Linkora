import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  Globe2,
  Link2,
  MousePointer2,
  Radio,
  Sparkles,
  UsersRound,
} from "lucide-react";

const clickActivity = [
  { day: "Mon", clicks: 820 },
  { day: "Tue", clicks: 1120 },
  { day: "Wed", clicks: 940 },
  { day: "Thu", clicks: 1480 },
  { day: "Fri", clicks: 1290 },
  { day: "Sat", clicks: 1760 },
  { day: "Sun", clicks: 1580 },
];

const topLinks = [
  { label: "spring-launch", url: "lnkora.co/spring", clicks: "8,492", width: "88%" },
  { label: "product-demo", url: "lnkora.co/demo", clicks: "6,731", width: "70%" },
  { label: "weekly-notes", url: "lnkora.co/notes", clicks: "4,208", width: "46%" },
];

const sources = [
  { label: "Direct", value: "38%", width: "38%", color: "#F0A68A" },
  { label: "Social", value: "29%", width: "29%", color: "#C17C79" },
  { label: "Search", value: "21%", width: "21%", color: "#D9A7A0" },
  { label: "Referral", value: "12%", width: "12%", color: "#8C7480" },
];

const audience = {
  countries: [
    { label: "United States", value: "42%", width: "42%" },
    { label: "United Kingdom", value: "24%", width: "24%" },
    { label: "Germany", value: "18%", width: "18%" },
    { label: "Other", value: "16%", width: "16%" },
  ],
  devices: [
    { label: "Mobile", value: "58%", width: "58%" },
    { label: "Desktop", value: "34%", width: "34%" },
    { label: "Tablet", value: "8%", width: "8%" },
  ],
  browsers: [
    { label: "Chrome", value: "54%", width: "54%" },
    { label: "Safari", value: "27%", width: "27%" },
    { label: "Firefox", value: "12%", width: "12%" },
    { label: "Other", value: "7%", width: "7%" },
  ],
};

const activityFeed = [
  { place: "New York, US", source: "Direct", time: "Just now", color: "bg-[#F0A68A]" },
  { place: "London, UK", source: "Social", time: "2 min ago", color: "bg-[#C17C79]" },
  { place: "Berlin, DE", source: "Search", time: "5 min ago", color: "bg-[#D9A7A0]" },
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09 } },
};

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

const panelClass = "rounded-2xl border border-white/[0.08] bg-[#342D35]";

function StatCard({ icon: Icon, label, value, change, down = false }) {
  return (
    <motion.div
      variants={reveal}
      whileHover={{ y: -3, borderColor: "rgba(240,166,138,0.38)" }}
      transition={{ duration: 0.25 }}
      className={`${panelClass} p-4 sm:p-5`}
    >
      <div className="flex items-center justify-between">
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#65505A]/40 text-[#F0A68A]"><Icon size={17} /></span>
        <span className={`flex items-center gap-1 text-[11px] font-medium ${down ? "text-[#B7A9B0]" : "text-[#F0A68A]"}`}>
          {down ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}{change}
        </span>
      </div>
      <p className="mt-4 text-xs text-[#B7A9B0]">{label}</p>
      <p className="mt-1 text-2xl font-semibold tracking-tight text-[#FBE2CB]">{value}</p>
    </motion.div>
  );
}

function BreakdownRow({ label, value, width, color = "#F0A68A" }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-xs">
        <span className="text-[#B7A9B0]">{label}</span>
        <span className="font-medium text-[#FBE2CB]">{value}</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
        <div className="h-full rounded-full" style={{ width, backgroundColor: color }} />
      </div>
    </div>
  );
}

function AnalyticsShowcase() {
  return (
    <section id="analytics" className="relative overflow-hidden px-6 py-20 lg:px-10 lg:py-28">
      <div className="pointer-events-none absolute -right-44 top-24 h-96 w-96 rounded-full bg-[#C17C79]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -left-48 bottom-12 h-96 w-96 rounded-full bg-[#F0A68A]/[0.06] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          variants={reveal}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-[#F0A68A]"><Sparkles size={14} /> ANALYTICS</span>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-[#FBE2CB] sm:text-4xl md:text-5xl">
            Every click <span className="text-[#F0A68A]">tells a story.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-[#B7A9B0]">
            Understand your audience, measure your performance and turn every link into meaningful insights.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.12 }}
          variants={stagger}
          className="overflow-hidden rounded-[26px] border border-[#C17C79]/25 bg-[#211C24] p-3 shadow-[0_25px_90px_rgba(0,0,0,0.28)] sm:p-5 lg:p-7"
        >
          <motion.div variants={reveal} className="mb-5 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C17C79]/20 text-[#F0A68A]"><BarChart3 size={19} /></div>
              <div><p className="text-sm font-semibold text-[#FBE2CB]">Analytics overview</p><p className="mt-0.5 text-xs text-[#B7A9B0]">Your links at a glance</p></div>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-white/[0.08] bg-[#29232B] px-3 py-2 text-xs text-[#B7A9B0]"><span className="h-1.5 w-1.5 rounded-full bg-[#F0A68A]" />Last 7 days <span className="ml-1 text-[#F0A68A]">7D</span></div>
          </motion.div>

          <motion.div variants={stagger} className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            <StatCard icon={MousePointer2} label="Total clicks" value="24,891" change="18.6%" />
            <StatCard icon={UsersRound} label="Unique visitors" value="18,204" change="12.4%" />
            <StatCard icon={Link2} label="Active links" value="128" change="8 new" />
            <motion.div variants={reveal} whileHover={{ y: -3, borderColor: "rgba(240,166,138,0.38)" }} className={`${panelClass} flex flex-col justify-between p-4 sm:p-5`}>
              <div className="flex items-center justify-between"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#65505A]/40 text-[#F0A68A]"><Radio size={17} /></span><span className="flex items-center gap-1.5 rounded-full border border-[#F0A68A]/20 bg-[#F0A68A]/[0.08] px-2 py-1 text-[9px] font-semibold tracking-wider text-[#F0A68A]"><span className="h-1.5 w-1.5 rounded-full bg-[#F0A68A]" /> LIVE</span></div>
              <div><p className="mt-4 text-xs text-[#B7A9B0]">Live activity</p><p className="mt-1 text-sm font-medium text-[#FBE2CB]">Clicks coming in</p></div>
            </motion.div>
          </motion.div>

          <div className="mt-3 grid gap-3 lg:grid-cols-[1.65fr_1fr]">
            <motion.div variants={reveal} whileHover={{ borderColor: "rgba(193,124,121,0.35)" }} className={`${panelClass} p-4 sm:p-5`}>
              <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                <div><p className="text-sm font-semibold text-[#FBE2CB]">Click activity</p><p className="mt-1 text-xs text-[#B7A9B0]">Daily performance across all links</p></div>
                <div className="text-right"><p className="text-xl font-semibold text-[#FBE2CB]">24,891</p><p className="mt-0.5 flex items-center justify-end gap-1 text-[10px] text-[#F0A68A]"><ArrowUpRight size={12} /> 18.6% vs. previous week</p></div>
              </div>
              <div className="h-[205px] w-full sm:h-[235px]">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={clickActivity} margin={{ top: 8, right: 4, left: -24, bottom: 0 }}>
                    <defs><linearGradient id="clickFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#F0A68A" stopOpacity={0.28} /><stop offset="95%" stopColor="#C17C79" stopOpacity={0.01} /></linearGradient></defs>
                    <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#B7A9B0", fontSize: 10 }} dy={8} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fill: "#8E8289", fontSize: 9 }} tickFormatter={(v) => `${v / 1000}k`} />
                    <Tooltip contentStyle={{ background: "#29232B", border: "1px solid rgba(193,124,121,.25)", borderRadius: 12, color: "#FBE2CB", fontSize: 12 }} labelStyle={{ color: "#B7A9B0" }} formatter={(value) => [`${value.toLocaleString()} clicks`, "Clicks"]} />
                    <Area type="monotone" dataKey="clicks" stroke="#F0A68A" strokeWidth={2.5} fill="url(#clickFill)" activeDot={{ r: 4, fill: "#FBE2CB", stroke: "#C17C79", strokeWidth: 2 }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            <motion.div variants={reveal} whileHover={{ borderColor: "rgba(193,124,121,0.35)" }} className={`${panelClass} p-4 sm:p-5`}>
              <div className="mb-5 flex items-start justify-between"><div><p className="text-sm font-semibold text-[#FBE2CB]">Top performing links</p><p className="mt-1 text-xs text-[#B7A9B0]">Most clicks this week</p></div><Link2 size={16} className="text-[#F0A68A]" /></div>
              <div className="space-y-5">
                {topLinks.map((link) => <div key={link.label}>
                  <div className="mb-2 flex items-center justify-between gap-3"><div className="min-w-0"><p className="truncate text-xs font-medium text-[#FBE2CB]">{link.label}</p><p className="mt-0.5 truncate text-[10px] text-[#8E8289]">{link.url}</p></div><span className="shrink-0 text-xs font-semibold text-[#FBE2CB]">{link.clicks}</span></div>
                  <div className="h-1.5 rounded-full bg-white/[0.07]"><div className="h-full rounded-full bg-gradient-to-r from-[#C17C79] to-[#F0A68A]" style={{ width: link.width }} /></div>
                </div>)}
              </div>
              <div className="mt-5 border-t border-white/[0.07] pt-4 text-[10px] text-[#8E8289]">Click counts are illustrative preview data</div>
            </motion.div>
          </div>

          <div className="mt-3 grid gap-3 lg:grid-cols-[1fr_1.15fr_1fr]">
            <motion.div variants={reveal} whileHover={{ borderColor: "rgba(193,124,121,0.35)" }} className={`${panelClass} p-4 sm:p-5`}>
              <div className="mb-4 flex items-center justify-between"><div><p className="text-sm font-semibold text-[#FBE2CB]">Traffic sources</p><p className="mt-1 text-xs text-[#B7A9B0]">Where clicks come from</p></div><Globe2 size={16} className="text-[#F0A68A]" /></div>
              <div className="mb-4 flex h-2 overflow-hidden rounded-full">{sources.map((source) => <div key={source.label} style={{ width: source.width, backgroundColor: source.color }} />)}</div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-3">{sources.map((source) => <div key={source.label} className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: source.color }} /><span className="flex-1 text-xs text-[#B7A9B0]">{source.label}</span><span className="text-xs font-medium text-[#FBE2CB]">{source.value}</span></div>)}</div>
            </motion.div>

            <motion.div variants={reveal} whileHover={{ borderColor: "rgba(193,124,121,0.35)" }} className={`${panelClass} p-4 sm:p-5`}>
              <div className="mb-4 flex items-center justify-between"><div><p className="text-sm font-semibold text-[#FBE2CB]">Audience insights</p><p className="mt-1 text-xs text-[#B7A9B0]">Visitor distribution by country</p></div><span className="text-[10px] text-[#F0A68A]">COUNTRY</span></div>
              <div className="space-y-3.5">{audience.countries.map((item) => <BreakdownRow key={item.label} {...item} color="#C17C79" />)}</div>
            </motion.div>

            <motion.div variants={reveal} whileHover={{ borderColor: "rgba(193,124,121,0.35)" }} className={`${panelClass} p-4 sm:p-5`}>
              <div className="mb-4"><p className="text-sm font-semibold text-[#FBE2CB]">Devices & browsers</p><p className="mt-1 text-xs text-[#B7A9B0]">How visitors are browsing</p></div>
              <div className="grid grid-cols-2 gap-4">
                <div><p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#8E8289]">Devices</p><div className="space-y-2.5">{audience.devices.map((item) => <BreakdownRow key={item.label} {...item} />)}</div></div>
                <div><p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#8E8289]">Browsers</p><div className="space-y-2.5">{audience.browsers.map((item) => <BreakdownRow key={item.label} {...item} color="#C17C79" />)}</div></div>
              </div>
            </motion.div>
          </div>

          <motion.div variants={reveal} className="mt-3 flex flex-col gap-3 rounded-2xl border border-[#C17C79]/20 bg-gradient-to-r from-[#342D35] to-[#302831] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F0A68A]/10 text-[#F0A68A]"><Radio size={16} /></span><div><p className="text-sm font-semibold text-[#FBE2CB]">Recent click activity</p><p className="mt-0.5 text-[10px] text-[#8E8289]">Illustrative events · preview only</p></div><span className="ml-1 flex items-center gap-1.5 rounded-full border border-[#F0A68A]/20 px-2 py-1 text-[9px] font-semibold tracking-wider text-[#F0A68A]"><span className="h-1.5 w-1.5 rounded-full bg-[#F0A68A]" />LIVE</span></div>
            <div className="grid gap-2 sm:grid-cols-3 sm:gap-4">{activityFeed.map((event) => <div key={event.place} className="flex items-center gap-2.5"><span className={`h-2 w-2 shrink-0 rounded-full ${event.color}`} /><div className="min-w-0"><p className="truncate text-[11px] text-[#FBE2CB]">{event.place} <span className="text-[#8E8289]">· {event.source}</span></p><p className="mt-0.5 text-[9px] text-[#8E8289]">{event.time}</p></div></div>)}</div>
          </motion.div>
        </motion.div>

        <motion.p initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: false }} transition={{ duration: 0.55 }} className="mt-5 text-center text-[11px] text-[#8E8289]">
          Dashboard values and activity shown are illustrative mock data.
        </motion.p>
      </div>
    </section>
  );
}

export default AnalyticsShowcase;
