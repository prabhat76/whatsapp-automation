"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { cn } from "@/lib/utils";
import { useAuth } from "@/hooks/use-auth";
import { useTotalUnread } from "@/hooks/use-total-unread";
import { useUnreadNotifications } from "@/hooks/use-unread-notifications";
import {
  BarChart3,
  Bell,
  Bot,
  ChevronRight,
  Crown,
  GitBranch,
  Inbox,
  Megaphone,
  Settings,
  Shield,
  User,
  UserCog,
  Users,
  Workflow,
  X,
  Zap,
  MessageCircle,
} from "lucide-react";
import type { AccountRole } from "@/lib/auth/roles";
import { useTranslations } from "next-intl";

const ROLE_CHIP: Record<
  AccountRole,
  { icon: typeof Crown; labelKey: string; className: string }
> = {
  owner: {
    icon: Crown,
    labelKey: "roleOwner",
    className: "border-amber-400/40 bg-amber-50 text-amber-700",
  },
  admin: {
    icon: Shield,
    labelKey: "roleAdmin",
    className: "border-primary/30 bg-primary/10 text-primary",
  },
  agent: {
    icon: UserCog,
    labelKey: "roleAgent",
    className: "border-border bg-muted text-foreground",
  },
  viewer: {
    icon: User,
    labelKey: "roleViewer",
    className: "border-border bg-card text-muted-foreground",
  },
};

interface NavItem {
  href: string;
  labelKey: string;
  icon: typeof Inbox;
  beta?: boolean;
}

const navItems: NavItem[] = [
  { href: "/dashboard", labelKey: "dashboard", icon: BarChart3 },
  { href: "/inbox", labelKey: "inbox", icon: Inbox },
  { href: "/notifications", labelKey: "notifications", icon: Bell },
  { href: "/contacts", labelKey: "contacts", icon: Users },
  { href: "/pipelines", labelKey: "pipelines", icon: GitBranch },
  { href: "/broadcasts", labelKey: "broadcasts", icon: Megaphone },
  { href: "/automations", labelKey: "automations", icon: Zap },
  { href: "/flows", labelKey: "flows", icon: Workflow, beta: true },
  { href: "/agents", labelKey: "aiAgents", icon: Bot },
];

const bottomNavItems = [
  { href: "/settings", labelKey: "settings", icon: Settings },
];

interface SidebarProps {
  open?: boolean;
  onClose?: () => void;
}

export function Sidebar({ open = false, onClose }: SidebarProps) {
  const t = useTranslations("Sidebar");
  const pathname = usePathname();
  const { profile, profileLoading, account, accountRole } = useAuth();
  const totalUnread = useTotalUnread();
  const unreadNotifications = useUnreadNotifications();

  const showAccountStrip =
    !profileLoading &&
    !!account?.name &&
    account.name !== profile?.full_name;

  useEffect(() => {
    onClose?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose?.(); };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <>
      <button
        type="button"
        aria-label={t("closeMenu")}
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-30 bg-black/30 backdrop-blur-sm transition-opacity lg:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex h-full w-64 flex-col border-r border-[#ffffff14] bg-[#073b32] text-white shadow-xl shadow-black/20",
          "transition-transform duration-200 ease-out will-change-transform",
          open ? "translate-x-0" : "-translate-x-full",
          "lg:static lg:z-0 lg:w-60 lg:translate-x-0 lg:transition-none lg:shadow-none",
        )}
        aria-label={t("primaryNav")}
      >
        {/* Logo */}
        <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-white/10 px-5">
          <Link href="/dashboard" className="flex items-center gap-3 group">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#25d366] shadow-lg shadow-[#25d366]/20 transition-transform duration-200 group-hover:scale-105">
              <MessageCircle className="h-5 w-5 text-white" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[15px] font-bold tracking-tight text-white">Wa<span className="text-[#4ce28a]">CRM</span></span>
              <span className="mt-1 text-[10px] font-medium text-emerald-100/55">WhatsApp automation</span>
            </div>
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("closeMenu")}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-emerald-50/60 hover:bg-white/10 hover:text-white lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));

            const showUnreadDot = item.href === "/inbox" && totalUnread > 0 && !isActive;
            const showNotifBadge = item.href === "/notifications" && unreadNotifications > 0;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-sm font-medium transition-all duration-150",
                  isActive
                    ? "border-white/10 bg-[#19a95f] text-white shadow-[0_8px_20px_rgba(0,0,0,0.16)]"
                    : "text-emerald-50/65 hover:border-white/[0.06] hover:bg-white/[0.07] hover:text-white",
                )}
              >
                <div className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all duration-150",
                  isActive
                    ? "bg-white/15"
                    : "bg-white/[0.06] group-hover:bg-white/10",
                )}>
                  <item.icon className={cn(
                    "h-[17px] w-[17px]",
                    isActive ? "text-white" : "text-[#5ee398]",
                  )} />
                </div>
                <span className="flex-1 truncate">{t(item.labelKey as string)}</span>
                {item.beta && (
                  <span className="rounded-full bg-amber-100 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-amber-700">
                    Beta
                  </span>
                )}
                {showUnreadDot && (
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#5ee398] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#25d366]" />
                  </span>
                )}
                {showNotifBadge && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#f05252] px-1 text-[10px] font-bold text-white">
                    {unreadNotifications > 9 ? "9+" : unreadNotifications}
                  </span>
                )}
                {isActive && <ChevronRight className="h-3.5 w-3.5 shrink-0 text-white/75" />}
              </Link>
            );
          })}

          <div className="my-3 border-t border-white/10" />

          {bottomNavItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 text-sm font-medium transition-all duration-150",
                  isActive
                    ? "border-white/10 bg-[#19a95f] text-white shadow-[0_8px_20px_rgba(0,0,0,0.16)]"
                    : "text-emerald-50/65 hover:border-white/[0.06] hover:bg-white/[0.07] hover:text-white",
                )}
              >
                <div className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-all duration-150",
                  isActive ? "bg-white/15" : "bg-white/[0.06] group-hover:bg-white/10",
                )}>
                  <item.icon className={cn("h-[17px] w-[17px]", isActive ? "text-white" : "text-[#5ee398]")} />
                </div>
                <span className="flex-1">{t(item.labelKey as string)}</span>
                {isActive && <ChevronRight className="h-3.5 w-3.5 shrink-0 text-white/75" />}
              </Link>
            );
          })}
        </nav>

        {showAccountStrip && account?.name && (
          <div className="shrink-0 border-t border-white/10 p-3">
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-2.5 py-2 text-xs text-emerald-50/70">
              <Users className="size-3.5 shrink-0 text-[#5ee398]" />
              <span className="truncate font-medium" title={account.name}>{account.name}</span>
              {accountRole && (() => {
                const meta = ROLE_CHIP[accountRole];
                const Icon = meta.icon;
                return (
                  <span className={`ml-auto inline-flex shrink-0 items-center gap-1 rounded-full border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${meta.className}`}>
                    <Icon className="size-3" />
                    {t(meta.labelKey as string)}
                  </span>
                );
              })()}
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
