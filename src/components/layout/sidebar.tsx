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
  color?: string;
}

const navItems: NavItem[] = [
  { href: "/dashboard",    labelKey: "dashboard",   icon: BarChart3,   color: "text-blue-500" },
  { href: "/inbox",        labelKey: "inbox",        icon: Inbox,       color: "text-green-500" },
  { href: "/notifications",labelKey: "notifications",icon: Bell,        color: "text-amber-500" },
  { href: "/contacts",     labelKey: "contacts",     icon: Users,       color: "text-violet-500" },
  { href: "/pipelines",    labelKey: "pipelines",    icon: GitBranch,   color: "text-pink-500" },
  { href: "/broadcasts",   labelKey: "broadcasts",   icon: Megaphone,   color: "text-orange-500" },
  { href: "/automations",  labelKey: "automations",  icon: Zap,         color: "text-yellow-500" },
  { href: "/flows",        labelKey: "flows",        icon: Workflow,    color: "text-cyan-500", beta: true },
  { href: "/agents",       labelKey: "aiAgents",     icon: Bot,         color: "text-indigo-500" },
];

const bottomNavItems = [
  { href: "/settings", labelKey: "settings", icon: Settings, color: "text-gray-500" },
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
          "fixed inset-y-0 left-0 z-40 flex h-full w-64 flex-col bg-card border-r border-border shadow-xl",
          "transition-transform duration-200 ease-out will-change-transform",
          open ? "translate-x-0" : "-translate-x-full",
          "lg:static lg:z-0 lg:w-60 lg:translate-x-0 lg:transition-none lg:shadow-none",
        )}
        aria-label={t("primaryNav")}
      >
        {/* Logo */}
        <div className="flex h-16 shrink-0 items-center justify-between px-5 border-b border-border">
          <Link href="/dashboard" className="flex items-center gap-3 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary shadow-sm shadow-primary/30 transition-transform duration-200 group-hover:scale-105">
              <MessageCircle className="h-5 w-5 text-white" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-sm font-bold text-foreground tracking-tight">WaCRM</span>
              <span className="text-[10px] text-muted-foreground font-medium">WhatsApp CRM</span>
            </div>
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label={t("closeMenu")}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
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
                  "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150",
                  isActive
                    ? "bg-primary text-white shadow-sm shadow-primary/25"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <div className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-all duration-150",
                  isActive
                    ? "bg-white/20"
                    : "bg-muted group-hover:bg-background",
                )}>
                  <item.icon className={cn(
                    "h-4 w-4",
                    isActive ? "text-white" : item.color,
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
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                  </span>
                )}
                {showNotifBadge && (
                  <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                    {unreadNotifications > 9 ? "9+" : unreadNotifications}
                  </span>
                )}
                {isActive && <ChevronRight className="h-3.5 w-3.5 text-white/60 shrink-0" />}
              </Link>
            );
          })}

          <div className="my-3 border-t border-border" />

          {bottomNavItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150",
                  isActive
                    ? "bg-primary text-white shadow-sm shadow-primary/25"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <div className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-lg transition-all duration-150",
                  isActive ? "bg-white/20" : "bg-muted group-hover:bg-background",
                )}>
                  <item.icon className={cn("h-4 w-4", isActive ? "text-white" : item.color)} />
                </div>
                <span className="flex-1">{t(item.labelKey as string)}</span>
                {isActive && <ChevronRight className="h-3.5 w-3.5 text-white/60 shrink-0" />}
              </Link>
            );
          })}
        </nav>

        {/* Workspace identity only; account actions live in the top navigation. */}
        <div className="shrink-0 border-t border-border p-3">
          {showAccountStrip && account?.name && (
            <div className="flex items-center gap-2 rounded-lg bg-muted px-2 py-1.5 text-xs text-muted-foreground">
              <Users className="size-3.5 shrink-0 text-primary" />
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
          )}
        </div>
      </aside>
    </>
  );
}
