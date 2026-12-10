import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Check,
  ChevronDown,
  CircleHelp,
  ContactRound,
  GitBranch,
  LockKeyhole,
  MessageCircle,
  MessageSquareText,
  Radio,
  ShieldCheck,
  Sparkles,
  UsersRound,
  Workflow,
  Zap,
  type LucideIcon,
} from "lucide-react";
import styles from "./landing.module.css";

export const metadata: Metadata = {
  title: { absolute: "WaCRM — WhatsApp conversations, handled together" },
  description:
    "A self-hostable WhatsApp CRM with a shared inbox, contacts, pipelines, broadcasts, no-code automations, and optional AI assistance.",
  robots: { index: true, follow: true },
};

const features: {
  icon: LucideIcon;
  category: string;
  title: string;
  description: string;
  detail: string;
}[] = [
  {
    icon: MessageSquareText,
    category: "Conversations",
    title: "One inbox for your whole team",
    description:
      "See customer messages together instead of passing one phone around. Assign each chat, add a note, and insert saved replies—including interactive buttons and lists.",
    detail: "Assignments · notes · quick replies · shared number",
  },
  {
    icon: ContactRound,
    category: "Customer details",
    title: "Remember the person, not just the chat",
    description:
      "Keep names, tags, and custom details beside each conversation. Import a CSV, clean up duplicates, and keep useful customer context close.",
    detail: "Tags · custom fields · CSV import · deduplication",
  },
  {
    icon: GitBranch,
    category: "Sales",
    title: "See what needs to happen next",
    description:
      "Move deals through a visual pipeline, connect them to conversations, and keep their value and stage in view.",
    detail: "Visual stages · deal values · linked chats",
  },
  {
    icon: Radio,
    category: "Campaigns",
    title: "Send updates to many contacts",
    description:
      "Build a broadcast from approved WhatsApp templates, personalize it for each recipient, and follow delivery and read results.",
    detail: "Approved templates · personalisation · delivery tracking",
  },
  {
    icon: Workflow,
    category: "Automations",
    title: "Let routine steps happen for you",
    description:
      "Create a visual workflow that reacts to a new message, contact, keyword, or schedule. Add conditions, waits, tags, and webhooks.",
    detail: "Visual builder · triggers · conditions · follow-ups",
  },
  {
    icon: Bot,
    category: "Optional AI",
    title: "Get a hand with replies",
    description:
      "Ask AI to draft a reply, or enable an optional auto-reply assistant grounded in your own FAQs and policies—with a clear handoff to a person.",
    detail: "Reply drafts · your knowledge base · human handoff",
  },
  {
    icon: Workflow,
    category: "WhatsApp Flows",
    title: "Guide customers with simple choices",
    description:
      "Build branching, button-driven conversations for menus, common questions, and triage before a teammate steps in.",
    detail: "Button-driven paths · reusable templates · run history",
  },
  {
    icon: MessageCircle,
    category: "Notifications",
    title: "Notice the conversations that need you",
    description:
      "Get a desktop alert for a new customer message and see conversations teammates have assigned to you.",
    detail: "Browser alerts · assignment notifications",
  },
  {
    icon: Zap,
    category: "At a glance",
    title: "Know how the work is going",
    description:
      "The live dashboard brings response times, message volume, open deals, campaign results, and recent activity into one place.",
    detail: "Reply times · messages · deals · activity",
  },
  {
    icon: UsersRound,
    category: "Your team",
    title: "Give everyone the right access",
    description:
      "Invite teammates to the same workspace and choose what they can do with owner, admin, agent, or viewer roles.",
    detail: "Team invitations · four permission levels",
  },
  {
    icon: ShieldCheck,
    category: "Your data",
    title: "Keep control of your CRM",
    description:
      "Run your own installation and use your own Supabase project. The code is MIT-licensed and can be adapted to your needs.",
    detail: "Self-hosted · open source · account-scoped data",
  },
];

const steps = [
  {
    number: "01",
    icon: LockKeyhole,
    title: "Set up your workspace",
    description:
      "Follow the setup guide to run WaCRM with your own database and connect your WhatsApp Business Cloud API.",
  },
  {
    number: "02",
    icon: UsersRound,
    title: "Bring in your people",
    description:
      "Invite teammates, import contacts, and decide who should handle each kind of conversation.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "Make the busywork lighter",
    description:
      "Start with the shared inbox, then add a simple automation or AI reply helper when you’re ready.",
  },
];

function ProductPreview() {
  return (
    <div className={`${styles.previewFloat} relative mx-auto w-full max-w-[610px]`} aria-hidden="true">
      <div className="absolute -left-7 top-16 hidden h-40 w-40 rounded-full bg-[#b8f1d0]/60 blur-3xl sm:block" />
      <div className="absolute -right-4 bottom-5 hidden h-44 w-44 rounded-full bg-[#c4e9e1]/70 blur-3xl sm:block" />
      <div className="relative overflow-hidden rounded-[24px] border border-[#dce9e2] bg-white shadow-[0_32px_90px_rgba(12,65,43,0.16)]">
        <div className="flex items-center justify-between border-b border-[#e8efeb] bg-[#fbfdfb] px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-xl bg-[#19b76a] text-white">
              <MessageCircle className="size-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-[#18382a]">WaCRM inbox</p>
              <p className="text-[10px] text-[#82938a]">Your team, in sync</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#ccebd8] bg-[#f0fbf4] px-2.5 py-1 text-[10px] font-semibold text-[#178b50]">
            <span className={`size-1.5 rounded-full bg-[#20bb68] ${styles.statusPulse}`} />
            Shared inbox
          </span>
        </div>

        <div className="grid min-h-[330px] grid-cols-[150px_minmax(0,1fr)] sm:grid-cols-[195px_minmax(0,1fr)]">
          <div className="border-r border-[#e8efeb] bg-[#fbfdfb] p-3 sm:p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#82938a]">Conversations</span>
              <span className="rounded-full bg-[#e7f7ed] px-1.5 py-0.5 text-[9px] font-bold text-[#198a4d]">3</span>
            </div>
            {[
              { initials: "AK", name: "Aarav Kumar", msg: "Thanks, that helps!", time: "now", active: true },
              { initials: "NS", name: "Neha Shah", msg: "Can I see the options?", time: "4m", active: false },
              { initials: "RM", name: "Rohan Mehta", msg: "I’ll check and reply.", time: "18m", active: false },
            ].map((chat) => (
              <div
                key={chat.initials}
                className={`mb-2 rounded-xl p-2 ${chat.active ? "bg-[#eaf8ef] ring-1 ring-[#d6efdf]" : ""}`}
              >
                <div className="flex items-center gap-2">
                  <span className={`flex size-7 shrink-0 items-center justify-center rounded-full text-[9px] font-bold ${chat.active ? "bg-[#1eaa60] text-white" : "bg-[#e7efea] text-[#557364]"}`}>
                    {chat.initials}
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[10px] font-semibold text-[#294536]">{chat.name}</span>
                  <span className="text-[8px] text-[#91a096]">{chat.time}</span>
                </div>
                <p className="mt-1 truncate pl-9 text-[9px] text-[#809087]">{chat.msg}</p>
              </div>
            ))}
            <div className="mt-4 rounded-lg border border-dashed border-[#d7e5dc] p-2 text-center text-[9px] text-[#87978d]">
              New messages appear here
            </div>
          </div>

          <div className="flex min-w-0 flex-col">
            <div className="flex items-center justify-between border-b border-[#e8efeb] px-3 py-3 sm:px-4">
              <div className="min-w-0">
                <p className="truncate text-[11px] font-bold text-[#203e2e]">Aarav Kumar</p>
                <p className="text-[9px] text-[#819187]">Customer · returning contact</p>
              </div>
              <span className="rounded-full bg-[#eef8f1] px-2 py-1 text-[9px] font-semibold text-[#26834d]">Open</span>
            </div>

            <div className="flex flex-1 flex-col justify-end gap-3 bg-[linear-gradient(180deg,#ffffff_0%,#f8fcf9_100%)] p-3 sm:p-4">
              <p className="self-center rounded-full bg-[#edf3ef] px-2.5 py-1 text-[8px] text-[#87968c]">Today</p>
              <div className="max-w-[85%] self-start rounded-2xl rounded-bl-md border border-[#e6ede8] bg-white px-3 py-2 shadow-sm">
                <p className="text-[10px] leading-relaxed text-[#40574a]">Hi! Could you help me choose the right plan?</p>
                <p className="mt-1 text-right text-[8px] text-[#98a49d]">10:32 am</p>
              </div>
              <div className="max-w-[85%] self-end rounded-2xl rounded-br-md bg-[#dff6e7] px-3 py-2">
                <p className="text-[10px] leading-relaxed text-[#28583b]">Of course. I can walk you through the options.</p>
                <p className="mt-1 text-right text-[8px] text-[#6d997a]">10:34 am · ✓✓</p>
              </div>
              <div className="flex items-center gap-2 self-start rounded-full border border-[#e8efeb] bg-white px-2.5 py-1.5 shadow-sm">
                <span className="flex size-5 items-center justify-center rounded-full bg-[#e9f8ee] text-[#1b9f58]">
                  <UsersRound className="size-3" />
                </span>
                <span className="text-[9px] font-medium text-[#617468]">Assigned to your sales team</span>
              </div>
            </div>

            <div className="border-t border-[#e8efeb] p-2.5 sm:p-3">
              <div className="flex items-center justify-between rounded-xl border border-[#e2ebe5] bg-white px-3 py-2 text-[9px] text-[#9aa79f]">
                <span>Write a reply…</span>
                <span className="flex size-6 items-center justify-center rounded-lg bg-[#20b866] text-white">
                  <ArrowRight className="size-3" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={`${styles.previewFloat} absolute -bottom-5 right-3 hidden items-center gap-2 rounded-xl border border-[#dce9e2] bg-white px-3 py-2.5 shadow-lg sm:flex`}>
        <span className="flex size-7 items-center justify-center rounded-lg bg-[#eaf8ef] text-[#1b9c55]">
          <Zap className="size-3.5" />
        </span>
        <span>
          <span className="block text-[9px] font-bold text-[#294536]">A follow-up is ready</span>
          <span className="block text-[8px] text-[#82938a]">Automation · no code needed</span>
        </span>
        <Check className="ml-1 size-3.5 text-[#1b9c55]" />
      </div>
    </div>
  );
}

export default function RootPage() {
  return (
    <main className="overflow-hidden bg-[#fbfdfb] text-[#183326]">
      <div className="border-b border-[#cbe9d5] bg-[#eaf8ef] px-4 py-2 text-center text-xs text-[#315d41]">
        Open source. Self-hostable. Built around your WhatsApp Business inbox.
      </div>

      <header className="sticky top-0 z-30 border-b border-[#e5eee8]/90 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5" aria-label="WaCRM home">
            <span className="flex size-9 items-center justify-center rounded-xl bg-[#19b76a] text-white shadow-sm shadow-[#13874d]/20">
              <MessageCircle className="size-[18px]" strokeWidth={2.5} />
            </span>
            <span className="text-lg font-extrabold tracking-[-0.06em] text-[#173c2a]">
              Wa<span className="text-[#19a85f]">CRM</span>
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
            <a href="#features" className="text-sm font-medium text-[#62756a] transition-colors hover:text-[#16864d]">Features</a>
            <a href="#how-it-works" className="text-sm font-medium text-[#62756a] transition-colors hover:text-[#16864d]">How it works</a>
            <a href="#your-data" className="text-sm font-medium text-[#62756a] transition-colors hover:text-[#16864d]">Your data</a>
            <a href="#faq" className="flex items-center gap-1 text-sm font-medium text-[#62756a] transition-colors hover:text-[#16864d]">
              FAQ <ChevronDown className="size-3.5" />
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <Link href="/login" className="hidden rounded-xl px-3 py-2 text-sm font-semibold text-[#486153] transition-colors hover:bg-[#eff7f1] sm:inline-flex">
              Sign in
            </Link>
            <Link href="/signup" className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#178c50] px-4 text-sm font-semibold text-white shadow-sm shadow-[#178c50]/20 transition hover:-translate-y-0.5 hover:bg-[#117843] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#178c50] motion-reduce:transform-none">
              Create account <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </header>

      <section className="relative isolate">
        <div className={`pointer-events-none absolute inset-0 -z-10 ${styles.heroGlow}`} />
        <div className={`pointer-events-none absolute inset-0 -z-10 opacity-30 ${styles.dotField}`} />
        <div className="mx-auto grid min-h-[660px] max-w-7xl items-center gap-12 px-5 py-16 sm:py-20 lg:grid-cols-[0.88fr_1.12fr] lg:gap-10 lg:px-8 lg:py-24">
          <div className="relative z-10 max-w-[590px]">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d8ebde] bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#3b684a] shadow-sm">
              <span className={`size-2 rounded-full bg-[#1cb566] ${styles.statusPulse}`} />
              A WhatsApp CRM you can make your own
            </div>
            <h1 className="max-w-[620px] text-[clamp(2.7rem,5.3vw,4.7rem)] font-semibold leading-[1.03] tracking-[-0.065em] text-[#153b28]">
              Make every WhatsApp conversation{" "}
              <span className="text-[#169653]">easier to handle.</span>
            </h1>
            <p className="mt-6 max-w-[530px] text-base leading-7 text-[#607568] sm:text-lg sm:leading-8">
              Bring customer chats, teammates, contact details, and follow-ups together. WaCRM helps you see who needs a reply and what to do next—without making your team learn a complicated system.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/signup" className="group inline-flex h-12 items-center gap-2 rounded-xl bg-[#178c50] px-5 text-sm font-semibold text-white shadow-[0_10px_26px_rgba(23,140,80,0.2)] transition hover:-translate-y-0.5 hover:bg-[#117843] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#178c50] motion-reduce:transform-none">
                Create your account
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <a href="#features" className="inline-flex h-12 items-center gap-2 rounded-xl border border-[#dce8df] bg-white/80 px-5 text-sm font-semibold text-[#315541] transition hover:border-[#9acdab] hover:bg-white">
                See what it can do <ArrowDown className="size-4" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-[#708277]">
              <span className="inline-flex items-center gap-1.5"><Check className="size-3.5 text-[#1a9c58]" /> Open-source and MIT-licensed</span>
              <span className="inline-flex items-center gap-1.5"><Check className="size-3.5 text-[#1a9c58]" /> Your own deployment and data</span>
            </div>
          </div>

          <div className="relative z-10 px-1 pb-8 pt-3 sm:px-5 lg:px-0 lg:py-10">
            <ProductPreview />
          </div>
        </div>
      </section>

      <section className="border-y border-[#e6eee8] bg-white" aria-label="Product principles">
        <div className="mx-auto grid max-w-7xl gap-px px-5 py-5 sm:grid-cols-3 lg:px-8">
          {[
            ["Your conversations", "Kept in one shared team inbox"],
            ["Your customer context", "Saved with contacts, tags, and notes"],
            ["Your setup", "Run and customise your own CRM"],
          ].map(([title, detail], index) => (
            <div key={title} className={`flex items-start gap-3 px-2 py-3 sm:px-5 ${index ? "sm:border-l sm:border-[#e6eee8]" : ""}`}>
              <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#eaf8ef] text-[#168e4e]">
                <Check className="size-4" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-[#264b34]">{title}</span>
                <span className="mt-0.5 block text-xs text-[#7b8d81]">{detail}</span>
              </span>
            </div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#188b50]">A simple way to start</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em] text-[#183b2a] sm:text-4xl">
              From “Who’s replying?” to “We’ve got it.”
            </h2>
            <p className="mt-4 text-base leading-7 text-[#6d7f73]">
              Keep the first steps simple. Your team can start with shared conversations and add automation only when it helps.
            </p>
          </div>

          <div className="relative mt-11 grid gap-4 md:grid-cols-3">
            <div className={`pointer-events-none absolute left-[17%] right-[17%] top-8 hidden h-px bg-[#d7e9dc] md:block ${styles.flowLine}`} />
            {steps.map(({ number, icon: Icon, title, description }, index) => (
              <article key={number} className="relative rounded-2xl border border-[#e2ece5] bg-white p-6 shadow-[0_8px_30px_rgba(25,70,43,0.04)]">
                <div className="relative z-10 flex items-center justify-between">
                  <span className="flex size-14 items-center justify-center rounded-2xl border border-[#d7efdf] bg-[#effaf2] text-[#188d4e]">
                    <Icon className="size-6" />
                  </span>
                  <span className="text-sm font-bold tracking-widest text-[#a2b7a8]">{number}</span>
                </div>
                <h3 className="mt-6 text-lg font-semibold text-[#244732]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#74857a]">{description}</p>
                {index < steps.length - 1 && <ArrowRight className="absolute right-5 top-8 hidden size-4 text-[#8db99a] md:block" />}
              </article>
            ))}
          </div>
          <p className="mt-5 text-xs text-[#8a9a8f]">
            WaCRM is a self-hosted template. You’ll need a Supabase project and WhatsApp Business Cloud API setup; the guide walks you through it.
          </p>
        </div>
      </section>

      <section id="features" className="scroll-mt-24 border-y border-[#e6eee8] bg-[#f2f8f3] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#188b50]">Tools that work together</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em] text-[#183b2a] sm:text-4xl">
                Less hunting through chats. More knowing what’s next.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-[#718176]">
              Start with the pieces you need. The rest are there when your workflow grows.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {features.map(({ icon: Icon, category, title, description, detail }, index) => (
              <article
                key={title}
                className={`${styles.featureCard} rounded-2xl border border-[#e0ebe3] bg-white p-5 shadow-[0_6px_22px_rgba(25,70,43,0.035)] sm:p-6`}
                style={{ animationDelay: `${index * 65}ms` }}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-[#eaf8ef] text-[#168e4e]">
                    <Icon className="size-5" />
                  </span>
                  <span className="rounded-full bg-[#f3f8f4] px-2.5 py-1 text-[10px] font-semibold text-[#67806e]">{category}</span>
                </div>
                <h3 className="mt-5 text-lg font-semibold leading-snug tracking-tight text-[#244732]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#718176]">{description}</p>
                <p className="mt-5 border-t border-[#edf2ee] pt-3 text-[11px] font-medium text-[#87968b]">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="your-data" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[1fr_0.85fr] lg:items-center lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#188b50]">Made to be yours</p>
            <h2 className="mt-3 max-w-xl text-3xl font-semibold tracking-[-0.045em] text-[#183b2a] sm:text-4xl">
              Your CRM. Your rules. Your customer data.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-[#6d7f73]">
              WaCRM is software you can run and customise—not a locked-in service. You bring the hosting, database, and WhatsApp credentials; your team gets a connected place to do the work.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="https://wacrm.tech/docs" target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#178c50] px-4 text-sm font-semibold text-white transition hover:bg-[#117843]">
                Read the setup guide <ArrowUpRight className="size-4" />
              </a>
              <a href="https://github.com/ArnasDon/wacrm" target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#dce8df] bg-white px-4 text-sm font-semibold text-[#315541] transition hover:bg-[#f4faf5]">
                View the open-source project <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>

          <div className="rounded-3xl bg-[#103c2b] p-6 text-white shadow-[0_24px_70px_rgba(16,60,43,0.18)] sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-[#25d366] text-white"><ShieldCheck className="size-5" /></span>
              <div>
                <p className="text-sm font-semibold">More control, when you need it</p>
                <p className="text-xs text-emerald-100/60">For builders and growing teams</p>
              </div>
            </div>
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                <p className="text-sm font-semibold">Connect your own tools</p>
                <p className="mt-1.5 text-sm leading-6 text-emerald-50/65">Use the scoped REST API to connect WaCRM to other systems. API keys can be revoked when you no longer need them.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                <p className="text-sm font-semibold">Use AI on your terms</p>
                <p className="mt-1.5 text-sm leading-6 text-emerald-50/65">AI is optional. Bring your own OpenAI or Anthropic key; the assistant can use your team’s own knowledge content.</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                <p className="text-sm font-semibold">Connect your own AI tools</p>
                <p className="mt-1.5 text-sm leading-6 text-emerald-50/65">The optional MCP server lets compatible assistants access CRM information. It is read-only by default; writes require opt-in.</p>
              </div>
              <div className="flex items-start gap-2 text-xs leading-5 text-emerald-100/60">
                <CircleHelp className="mt-0.5 size-4 shrink-0" />
                <p>AI and WhatsApp usage may have separate provider requirements or costs. WaCRM does not claim to include those services.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 border-t border-[#e6eee8] bg-white py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#188b50]">Good to know</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em] text-[#183b2a] sm:text-4xl">A few plain answers.</h2>
            <p className="mt-4 text-sm leading-6 text-[#718176]">New to CRM tools? Start with the shared inbox. You can learn the other parts as you need them.</p>
          </div>
          <div className="divide-y divide-[#e7eee9]">
            {[
              ["Is WaCRM a hosted subscription service?", "No. This repository is a self-hostable CRM template. You run it with your own hosting, Supabase project, and WhatsApp Business Cloud API credentials."],
              ["Do I have to use every feature?", "No. Start with the shared inbox and contacts. Pipelines, broadcasts, automations, and AI assistance are separate tools you can use when they fit your work."],
              ["Can I use AI without turning on automatic replies?", "Yes. AI reply drafts are available in the inbox. Automatic replies are a separate optional feature, with limits and a handoff back to a person."],
              ["Where do I get help setting it up?", "The setup documentation covers the database, WhatsApp connection, environment settings, and deployment. The app is designed to be customised by the person or team running it."],
            ].map(([question, answer]) => (
              <details key={question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-sm font-semibold text-[#294b35] marker:hidden">
                  {question}
                  <ChevronDown className="size-4 shrink-0 text-[#4c9163] transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 max-w-2xl pr-8 text-sm leading-6 text-[#718176]">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 pt-4 sm:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] bg-[#103c2b] px-6 py-12 text-center text-white sm:px-12 sm:py-16">
          <div className={`pointer-events-none absolute inset-0 opacity-40 ${styles.ctaGlow}`} />
          <div className="relative mx-auto max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-200">A clearer way to work together</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.045em] sm:text-4xl">Bring your WhatsApp workflow into one place.</h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-emerald-50/70">
              Explore the app, create an account, or read the setup guide before you decide.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link href="/signup" className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#25d366] px-5 text-sm font-semibold text-[#123c27] transition hover:bg-[#4ce28a]">
                Create account <ArrowRight className="size-4" />
              </Link>
              <a href="https://wacrm.tech/docs" target="_blank" rel="noreferrer" className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/20 px-5 text-sm font-semibold text-white transition hover:bg-white/10">
                Read setup docs <ArrowUpRight className="size-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#e3ece6] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-7 text-xs text-[#819086] sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <Link href="/" className="inline-flex items-center gap-2 font-bold text-[#294b35]">
            <span className="flex size-7 items-center justify-center rounded-lg bg-[#19b76a] text-white"><MessageCircle className="size-3.5" /></span>
            WaCRM
          </Link>
          <p>Open-source software for teams that talk to customers on WhatsApp.</p>
          <div className="flex gap-4">
            <a href="https://wacrm.tech/docs" target="_blank" rel="noreferrer" className="hover:text-[#178c50]">Documentation</a>
            <Link href="/login" className="hover:text-[#178c50]">Sign in</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
