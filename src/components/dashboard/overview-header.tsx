'use client'

import { useRouter } from 'next/navigation'
import { Briefcase, ChevronDown, Plus, Radio, UserPlus, Zap } from 'lucide-react'
import { useTranslations } from 'next-intl'

import { buttonVariants } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  OVERVIEW_RANGES,
  minutesBetween,
  needsSetup,
  type DashboardOverview,
  type OverviewRange,
} from '@/lib/dashboard/overview'
import { Skeleton } from './skeleton'
import { useFormatDuration } from './use-format-duration'
import { WhatsAppHealthChip } from './whatsapp-health-chip'

const NEW_ITEMS = [
  { key: 'newContact', href: '/contacts', icon: UserPlus },
  { key: 'newDeal', href: '/pipelines', icon: Briefcase },
  { key: 'newBroadcast', href: '/broadcasts/new', icon: Radio },
  { key: 'newAutomation', href: '/automations/new', icon: Zap },
] as const

function partOfDay(date: Date): 'morning' | 'afternoon' | 'evening' {
  const h = date.getHours()
  if (h < 12) return 'morning'
  if (h < 18) return 'afternoon'
  return 'evening'
}

export function OverviewHeader({
  data,
  now,
  name,
  range,
  onRangeChange,
}: {
  data: DashboardOverview | null
  now: number
  name: string | null
  range: OverviewRange
  onRangeChange: (range: OverviewRange) => void
}) {
  const t = useTranslations('Dashboard.overview.header')
  const router = useRouter()
  const formatDuration = useFormatDuration()
  const firstName = name?.trim().split(/\s+/)[0] || null

  let context: string | null = null
  if (data) {
    const a = data.attention
    if (needsSetup(data.setup)) context = t('contextSetup')
    else if (a.waiting > 0 && a.oldestWaitingSince)
      context = t('contextWaiting', {
        count: a.waiting,
        wait: formatDuration(minutesBetween(a.oldestWaitingSince, now)),
      })
    else context = t('contextClear')
  }

  const statusDot =
    !data || needsSetup(data.setup)
      ? 'bg-amber-300'
      : data.attention.waitingOverTarget > 0
        ? 'bg-rose-300'
        : data.attention.waiting > 0
          ? 'bg-amber-300'
          : 'bg-emerald-300'

  return (
    <div className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-[#073b32] via-[#075e4c] to-[#08775b] px-5 py-5 text-white shadow-[0_16px_40px_rgba(4,75,56,0.2)] sm:px-7 sm:py-6">
      <div className="pointer-events-none absolute -right-10 -top-24 -z-10 size-72 rounded-full border border-white/10 bg-white/[0.04]" />
      <div className="pointer-events-none absolute -bottom-36 right-[18%] -z-10 size-64 rounded-full border border-white/[0.08]" />
      <div className="flex flex-col gap-5 2xl:flex-row 2xl:items-center 2xl:justify-between">
        <div className="min-w-0">
          {data ? (
            <>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-100/70">
                {t(`range.${range}`)}
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-[30px]">
                {firstName
                  ? t(`greeting.${partOfDay(new Date(now))}`, { name: firstName })
                  : t(`greetingNoName.${partOfDay(new Date(now))}`)}
              </h2>
              <p className="mt-2 flex items-center gap-2 text-sm text-emerald-50/80">
                <span className={`size-2 shrink-0 rounded-full ${statusDot} shadow-[0_0_12px_currentColor]`} aria-hidden />
                {context}
              </p>
            </>
          ) : (
            <>
              <Skeleton className="h-3 w-24 bg-white/15" />
              <Skeleton className="mt-3 h-8 w-56 bg-white/15" />
              <Skeleton className="mt-2 h-4 w-80 bg-white/15" />
            </>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2 2xl:justify-end">
          <div className="rounded-lg border border-white/15 bg-white/10 p-1">
            <Tabs value={String(range)} onValueChange={(v) => onRangeChange(Number(v) as OverviewRange)}>
              <TabsList aria-label={t('rangeLabel')} className="bg-transparent">
                {OVERVIEW_RANGES.map((r) => (
                  <TabsTrigger
                    key={r}
                    value={String(r)}
                    className="px-2.5 text-xs text-white/70 hover:text-white data-active:bg-white data-active:text-emerald-950"
                  >
                    {t(`range.${r}`)}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
          <WhatsAppHealthChip />
          <DropdownMenu>
            <DropdownMenuTrigger className={buttonVariants({ size: 'sm', variant: 'secondary' })}>
              <Plus aria-hidden />
              {t('new')}
              <ChevronDown className="opacity-70" aria-hidden />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              {NEW_ITEMS.map(({ key, href, icon: Icon }) => (
                <DropdownMenuItem key={key} onClick={() => router.push(href)}>
                  <Icon aria-hidden />
                  {t(key)}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  )
}
