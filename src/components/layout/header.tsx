"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import { Bell, LogOut, Menu, Search, Settings as SettingsIcon, User } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ModeToggle } from "@/components/layout/mode-toggle";
import { useTranslations } from "next-intl";

const pageTitles: Record<string, string> = {
  "/dashboard": "dashboard",
  "/inbox": "inbox",
  "/notifications": "notifications",
  "/contacts": "contacts",
  "/pipelines": "pipelines",
  "/broadcasts": "broadcasts",
  "/automations": "automations",
  "/settings": "settings",
};

function getPageTitleKey(pathname: string): string {
  if (pageTitles[pathname]) return pageTitles[pathname];
  const match = Object.entries(pageTitles).find(([path]) => pathname.startsWith(path));
  return match ? match[1] : "dashboard";
}

interface HeaderProps {
  onOpenSidebar?: () => void;
}

export function Header({ onOpenSidebar }: HeaderProps) {
  const t = useTranslations("Header");
  const pathname = usePathname();
  const { profile, signOut } = useAuth();
  const titleKey = getPageTitleKey(pathname);

  const initial =
    profile?.full_name?.charAt(0)?.toUpperCase() ??
    profile?.email?.charAt(0)?.toUpperCase() ??
    "U";

  return (
    <header className="sticky top-0 z-20 flex h-[76px] shrink-0 items-center justify-between gap-4 border-b-2 border-b-primary/60 bg-card/95 px-4 shadow-sm backdrop-blur-md lg:px-6">
      {/* Left */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label={t("openMenu")}
          className="flex h-9 w-9 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <span className="h-8 w-1 shrink-0 rounded-full bg-primary" aria-hidden />
        <div className="flex flex-col leading-none">
          <h1 className="text-base font-bold capitalize tracking-tight text-foreground">
            {t(titleKey as string)}
          </h1>
          <p className="mt-1 text-xs text-muted-foreground hidden sm:block">
            {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
          </p>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* Search button */}
        <button
          type="button"
          className="hidden h-9 w-9 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary sm:flex"
          aria-label="Search"
        >
          <Search className="h-4 w-4" />
        </button>

        {/* Notifications */}
        <Link
          href="/notifications"
          className="relative flex h-9 w-9 items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />

        </Link>

        <ModeToggle className="hover:bg-primary/10 hover:text-primary" />

        {/* Divider */}
        <div className="h-6 w-px bg-border mx-1" />

        {/* Avatar dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger
            className="flex items-center gap-2.5 rounded-xl px-2 py-1.5 transition-colors hover:bg-primary/10 focus:outline-none data-popup-open:bg-primary/10"
            aria-label={t("openAccountMenu")}
          >
            <Avatar className="size-8 ring-2 ring-primary/30">
              {profile?.avatar_url && (
                <AvatarImage src={profile.avatar_url} alt={profile.full_name ?? ""} />
              )}
              <AvatarFallback className="bg-primary/10 text-sm font-bold text-primary">
                {initial}
              </AvatarFallback>
            </Avatar>
            <div className="hidden sm:flex flex-col leading-none text-left">
              <span className="text-sm font-semibold text-foreground">
                {profile?.full_name ?? t("defaultUser")}
              </span>
              <span className="text-xs text-muted-foreground truncate max-w-32">
                {profile?.email ?? ""}
              </span>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" sideOffset={6} className="min-w-56">
            <div className="px-3 py-2 border-b border-border mb-1">
              <p className="text-sm font-semibold text-foreground">{profile?.full_name ?? t("defaultUser")}</p>
              <p className="text-xs text-muted-foreground truncate">{profile?.email ?? ""}</p>
            </div>
            <DropdownMenuItem render={<Link href="/settings?tab=profile" />}>
              <User className="size-4 text-muted-foreground" />
              {t("menuProfile")}
            </DropdownMenuItem>
            <DropdownMenuItem render={<Link href="/settings?tab=whatsapp" />}>
              <SettingsIcon className="size-4 text-muted-foreground" />
              {t("menuSettings")}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={signOut} className="text-red-600 focus:text-red-600 focus:bg-red-50">
              <LogOut className="size-4" />
              {t("menuSignOut")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
