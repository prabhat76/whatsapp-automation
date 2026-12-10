import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CalendarDays,
  ChevronDown,
  CircleCheck,
  MessageCircle,
  Star,
  Zap,
} from "lucide-react";

const featurePills = [
  { icon: Zap, label: "17+\nFeatures" },
  { icon: CalendarDays, label: "Calendar\nScheduling" },
  { icon: MessageCircle, label: "WA Flow\nForms Inside" },
  { icon: Bot, label: "AI Bot\nAuto assign" },
];

const navItems = ["Features", "Industries", "Free Tools", "Pricing", "Changelog", "Jobs & Careers", "Contact Us"];

function PhoneMockup() {
  return (
    <div className="relative mx-auto h-[430px] w-[270px] sm:h-[470px] sm:w-[290px] lg:h-[430px] lg:w-[270px] xl:h-[470px] xl:w-[290px]">
      <div className="absolute left-1/2 top-0 h-full w-[230px] -translate-x-1/2 rounded-[38px] border-[5px] border-[#dfe8e6] bg-[#edf5f3] shadow-[0_28px_55px_rgba(40,91,77,0.16)] sm:w-[245px] lg:w-[230px] xl:w-[245px]" />
      <div className="absolute left-1/2 top-3 h-4 w-16 -translate-x-1/2 rounded-b-[13px] bg-[#090d0c]" />
      <div className="absolute left-1/2 top-[27px] flex h-[390px] w-[218px] -translate-x-1/2 flex-col overflow-hidden rounded-[30px] bg-[#f7faf9] sm:h-[430px] sm:w-[233px] lg:h-[390px] lg:w-[218px] xl:h-[430px] xl:w-[233px]">
        <div className="h-[58px] shrink-0 bg-[#092d27] px-3 pt-5 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#22c58a] text-[11px] font-bold">W</div>
              <div>
                <p className="text-[10px] font-semibold leading-none">Wampli Dashboard</p>
                <p className="mt-1 text-[7px] text-white/55">+1 (987) 654-3210</p>
              </div>
            </div>
            <span className="rounded-full bg-[#1cae78] px-2 py-1 text-[7px] font-bold">LIVE</span>
          </div>
        </div>

        <div className="space-y-2 px-3 pt-3">
          <div className="flex h-11 items-center gap-2 rounded-xl border border-[#dfe7e5] bg-white px-2.5 shadow-sm">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#edf6f3] text-[9px]">🤖</div>
            <div>
              <p className="text-[7px] text-[#8a9a96]">AI Bot</p>
              <p className="text-[9px] font-semibold text-[#263a35]">Chat assigned</p>
            </div>
            <span className="ml-auto text-[7px] text-[#9aa8a5]">Today, 10:22 AM</span>
          </div>

          <div className="ml-8 h-[44px] rounded-xl bg-[#f0f3f2] px-3 py-2">
            <p className="text-[8px] text-[#6d7d79]">🎉 New lead from campaign!</p>
            <div className="mt-1.5 ml-auto w-fit rounded-md bg-[#24b97b] px-2 py-1 text-[7px] font-semibold text-white">Label: Premium Lead ✓</div>
          </div>

          <div className="flex h-9 items-center gap-2 rounded-xl border border-[#e3eae8] bg-white px-2.5">
            <Bot className="h-3.5 w-3.5 text-[#20b47a]" />
            <p className="text-[8px] text-[#53645f]">AI assigned to sales team.</p>
          </div>

          <div className="rounded-xl border border-[#dde7e4] bg-white p-2.5 shadow-sm">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-[8px] font-bold text-[#31423e]">▣ Tasks Today</p>
              <span className="text-[7px] font-bold text-[#24a66f]">3 pending</span>
            </div>
            {[
              ["Follow up — Priya", "Due 2pm"],
              ["Send proposal", "In progress"],
              ["Demo call — Rahul", "Done ✓"],
            ].map(([task, status]) => (
              <div key={task} className="flex items-center border-t border-[#eef2f1] py-1.5 text-[7px]">
                <span className="text-[#71817d]">{task}</span>
                <span className="ml-auto font-medium text-[#42534f]">{status}</span>
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-[#dde7e4] bg-white p-2.5">
            <div className="mb-2 flex items-center justify-between rounded-lg bg-[#25b87b] px-2 py-1.5 text-[8px] font-bold text-white">
              <span>📅 April 2026</span>
              <span>‹ ›</span>
            </div>
            <div className="grid grid-cols-7 gap-y-1 text-center text-[7px] text-[#71817d]">
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((day) => <span key={day}>{day}</span>)}
              {[["26", ""], ["27", ""], ["28", ""], ["29", ""], ["30", ""], ["31", ""], ["1", ""], ["2", ""], ["3", ""], ["4", ""], ["5", ""], ["6", ""], ["7", ""], ["8", ""], ["9", ""], ["10", ""], ["11", ""], ["12", "active"], ["13", ""], ["14", ""], ["15", ""], ["16", ""], ["17", ""], ["18", ""], ["19", ""], ["20", ""], ["21", ""], ["22", ""], ["23", ""], ["24", ""], ["25", ""]].map(([day, active], i) => (
                <span key={`${day}-${i}`} className={active ? "mx-auto flex h-5 w-5 items-center justify-center rounded-full bg-[#25b87b] font-bold text-white" : ""}>{day}</span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute left-[-34px] top-[58px] hidden items-center gap-2 rounded-xl border border-[#edf0ef] bg-white px-3 py-2.5 shadow-[0_12px_26px_rgba(48,79,70,0.12)] sm:flex lg:left-[-30px] xl:left-[-52px]">
        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#eef7f4]">🤖</div>
        <div>
          <p className="text-[8px] text-[#82918d]">AI Bot</p>
          <p className="text-[9px] font-semibold text-[#31423e]">Chat assigned</p>
        </div>
      </div>

      <div className="absolute bottom-[58px] right-[-42px] hidden rounded-xl border border-[#edf0ef] bg-white px-3 py-2.5 shadow-[0_12px_26px_rgba(48,79,70,0.12)] sm:block lg:right-[-28px] xl:right-[-48px]">
        <p className="text-[8px] text-[#82918d]">📅 Meeting</p>
        <p className="mt-0.5 text-[9px] font-bold text-[#31423e]">Scheduled!</p>
      </div>
    </div>
  );
}

export default function RootPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-white text-[#101827]">
      <div className="flex h-8 items-center justify-center bg-[#092c27] px-4 text-center text-[10px] font-medium text-[#d9e5e2] sm:text-xs">
        <span><span className="font-bold text-[#2de0a1]">New:</span> Wampli now has Calendar Scheduling, Task Management &amp; WhatsApp Flows — all live now! <button className="ml-1 underline underline-offset-2">Sign up free <span aria-hidden="true">→</span></button></span>
      </div>

      <header className="relative z-20 h-[76px] border-b border-[#edf1f0] bg-white/95">
        <div className="mx-auto flex h-full max-w-[1180px] items-center justify-between px-5 lg:px-8">
          <Link href="/" className="text-[20px] font-black tracking-[-1.5px] text-[#20b97d]">
            WA<span className="text-[#111827]">MPLI</span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <Link key={item} href="#" className="flex items-center gap-1 text-[12px] font-medium text-[#52615d] hover:text-[#1cb47b]">
                {item}
                {["Features", "Industries", "Free Tools"].includes(item) && <ChevronDown className="h-3 w-3" />}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-2 sm:flex">
            <button className="flex h-[40px] items-center gap-2 rounded-lg border border-[#dde6e3] bg-white px-3 text-[11px] font-semibold text-[#52615d] shadow-sm">
              <span aria-hidden="true">🧮</span> Cost Calculator
            </button>
            <Link href="/login" className="flex h-[40px] items-center rounded-lg border border-[#dde6e3] px-4 text-[11px] font-semibold text-[#52615d]">Log in</Link>
            <Link href="/signup" className="flex h-[40px] items-center rounded-lg bg-[#20b77a] px-4 text-[11px] font-semibold text-white shadow-[0_5px_12px_rgba(32,183,122,0.18)]">Sign up free <span className="ml-1">→</span></Link>
          </div>
        </div>
      </header>

      <section className="relative border-b border-[#edf1f0]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "linear-gradient(#edf2f0 1px, transparent 1px), linear-gradient(90deg, #edf2f0 1px, transparent 1px)",
            backgroundSize: "34px 34px",
            maskImage: "linear-gradient(to bottom, transparent 0, rgba(0,0,0,.8) 14%, rgba(0,0,0,.8) 75%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent 0, rgba(0,0,0,.8) 14%, rgba(0,0,0,.8) 75%, transparent 100%)",
          }}
        />
        <div className="relative mx-auto grid min-h-[570px] max-w-[1180px] grid-cols-1 items-center px-6 lg:grid-cols-[52%_48%] lg:px-8">
          <div className="relative z-10 py-14 lg:py-0">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#dfe9e6] bg-white px-3 py-1.5 text-[11px] font-semibold text-[#476057] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#23bd82] ring-4 ring-[#dff6ec]" />
              Official WhatsApp Cloud API — Trusted by 500+ Businesses
            </div>

            <h1 className="max-w-[560px] text-[44px] font-black leading-[0.98] tracking-[-3px] text-[#0b1726] sm:text-[58px] lg:text-[54px] xl:text-[62px]">
              Grow faster with
              <br />
              <span className="relative text-[#20b879]">
                WhatsApp
              </span>
              {" "}— the
              <br />
              smart way.
            </h1>

            <p className="mt-7 max-w-[530px] text-[14px] leading-7 text-[#60716c] sm:text-[15px]">
              Chat, automate, run campaigns, schedule meetings with <strong className="font-bold text-[#1bb77a]">Calendar</strong>,
              <br className="hidden sm:block" /> manage tasks &amp; your team — all from one powerful Wampli
              <br className="hidden sm:block" /> dashboard. <strong className="font-bold text-[#263a35]">No tech headache. Just results.</strong>
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/signup" className="flex h-[48px] items-center gap-2 rounded-xl bg-[#20b77a] px-6 text-[13px] font-bold text-white shadow-[0_8px_18px_rgba(32,183,122,0.16)]">
                <MessageCircle className="h-4 w-4 fill-white" />
                Get Started Free
              </Link>
              <Link href="/login" className="flex h-[48px] items-center rounded-xl border border-[#dde7e4] bg-white px-7 text-[13px] font-bold text-[#273935] shadow-sm">
                Log in <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <div className="flex items-center">
                {["R", "A", "S", "M"].map((letter, i) => (
                  <span key={letter} className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-[9px] font-bold text-white ${["bg-[#1ba66f]", "bg-[#ee775e]", "bg-[#698f91]", "bg-[#263d38]"][i]} ${i ? "-ml-2" : ""}`}>{letter}</span>
                ))}
                <span className="ml-2 text-[11px] text-[#72817d]"><strong className="text-[#31433e]">500+</strong> businesses already scaling</span>
              </div>
              <div className="flex items-center gap-1 text-[11px] text-[#72817d]">
                <div className="flex text-[#ff9f43]">{[0, 1, 2, 3, 4].map((star) => <Star key={star} className="h-3.5 w-3.5 fill-[#ff9f43]" />)}</div>
                <span className="ml-1">4.0 rated</span>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {featurePills.map(({ icon: Icon, label }) => (
                <div key={label} className="flex h-[42px] min-w-[128px] items-center gap-2 rounded-full border border-[#e1e8e6] bg-white px-3 shadow-sm">
                  <Icon className="h-4 w-4 text-[#20a775]" />
                  <span className="whitespace-pre-line text-[9px] font-bold leading-[11px] text-[#43534f]">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden h-full items-center justify-center lg:flex">
            <div className="absolute right-[-60px] top-[145px] h-[270px] w-[270px] rounded-full bg-[#ecf8f3] opacity-70 blur-3xl" />
            <PhoneMockup />
          </div>
        </div>
      </section>

      <section className="relative h-[86px] bg-white">
        <div className="mx-auto flex h-full max-w-[1180px] items-center justify-center px-5 lg:px-8">
          <div className="grid w-full grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              ["logoMeta", "📱", "Official WhatsApp", "Business Partner"],
              ["logoMeta", "∞", "Meta Business Partner", "Business Solution Provider"],
              ["logoTrust", "★", "Trustpilot", "Read our reviews"],
              ["logoPlay", "▶", "Download Our App", "on Google Play"],
            ].map(([type, mark, title, subtitle], i) => (
              <div key={title} className="flex h-[52px] items-center gap-3 rounded-full border border-[#e0e7e5] bg-white px-4 shadow-[0_4px_12px_rgba(54,78,70,0.06)]">
                <span className={`flex h-8 w-8 shrink-0 items-center justify-center text-[16px] ${type === "logoMeta" ? "rounded-full bg-[#eff4f3] text-[#36a8df]" : type === "logoTrust" ? "text-[#22b47a]" : "rounded-md bg-[#eef7f3] text-[#20b77a]"}`}>{mark}</span>
                <div className="min-w-0">
                  <p className="truncate text-[10px] font-bold text-[#31423e]">{title}</p>
                  <p className="truncate text-[8px] text-[#82918d]">{subtitle}</p>
                </div>
                {i === 3 && <ChevronDown className="ml-auto h-4 w-4 -rotate-90 text-[#788681]" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <button
        type="button"
        className="fixed bottom-5 right-5 z-30 flex h-[44px] items-center gap-2 rounded-full bg-[#20b77a] px-5 text-[12px] font-bold text-white shadow-[0_8px_24px_rgba(32,183,122,0.28)]"
      >
        <CircleCheck className="h-4 w-4" />
        Live Chat
      </button>
    </main>
  );
}
