"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ArrowRight,
  CheckCircle2,
  Lock,
  Mail,
  MessageCircle,
  Shield,
  Users,
  Zap,
} from "lucide-react";

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginPageInner />
    </Suspense>
  );
}

function LoginPageInner() {
  const searchParams = useSearchParams();
  const inviteToken = searchParams.get("invite");
  const t = useTranslations("LoginPage");
  const linkError = searchParams.get("error");
  const linkErrorMessage =
    linkError === "link_expired"
      ? t("linkExpired")
      : linkError === "link_invalid"
        ? t("linkInvalid")
        : null;

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) { setError(error.message); setLoading(false); return; }
    const destination = inviteToken ? `/join/${encodeURIComponent(inviteToken)}` : "/dashboard";
    window.location.href = destination;
  };

  const features = [
    { icon: MessageCircle, text: "Shared WhatsApp inbox for your team" },
    { icon: Users, text: "Contacts, tags & custom fields" },
    { icon: Zap, text: "No-code automations & broadcasts" },
    { icon: Shield, text: "Secure, self-hosted, MIT licensed" },
  ];

  return (
    <div className="flex min-h-screen">
      {/* Left — branding */}
      <div className="hidden lg:flex lg:w-[45%] flex-col justify-between relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #075e54 0%, #128c7e 50%, #25d366 100%)" }}>
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white/5" />
          <div className="absolute top-1/2 -left-32 h-64 w-64 rounded-full bg-white/5" />
          <div className="absolute -bottom-16 right-16 h-48 w-48 rounded-full bg-white/5" />
        </div>

        <div className="relative z-10 p-10">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 backdrop-blur-sm">
              <MessageCircle className="h-6 w-6 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <span className="text-xl font-bold text-white">WaCRM</span>
              <p className="text-xs text-white/60">WhatsApp Business CRM</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 px-10 pb-4">
          <h1 className="text-4xl font-bold text-white leading-tight mb-4">
            Your WhatsApp<br />inbox, supercharged.
          </h1>
          <p className="text-white/70 text-base mb-10">
            Manage conversations, contacts, and sales pipelines — all from one place.
          </p>
          <div className="space-y-3">
            {features.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/15">
                  <Icon className="h-3.5 w-3.5 text-white" />
                </div>
                <span className="text-sm text-white/80">{text}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 p-10 border-t border-white/10">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-white/60" />
            <span className="text-xs text-white/50">Trusted by teams worldwide · MIT Licensed · Self-hostable</span>
          </div>
        </div>
      </div>

      {/* Right — form */}
      <div className="flex flex-1 flex-col items-center justify-center bg-background px-6 py-12">
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="flex items-center gap-2.5 mb-10 lg:hidden">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl"
              style={{ background: "linear-gradient(135deg, #075e54, #25d366)" }}>
              <MessageCircle className="h-5 w-5 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <span className="text-lg font-bold text-foreground">WaCRM</span>
              <p className="text-xs text-muted-foreground">WhatsApp Business CRM</p>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-1">
              {inviteToken ? t("titleAccept") : "Welcome back"}
            </h2>
            <p className="text-muted-foreground text-sm">
              {inviteToken ? t("descAccept") : "Sign in to your WaCRM account"}
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {linkErrorMessage && !error && (
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700">
                <Shield className="h-4 w-4 mt-0.5 shrink-0" />
                {linkErrorMessage}
              </div>
            )}
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-sm font-medium text-foreground">
                {t("emailLabel")}
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder={t("emailPlaceholder")}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11 pl-10 border-border bg-card focus-visible:border-primary focus-visible:ring-primary/20"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-sm font-medium text-foreground">
                  {t("passwordLabel")}
                </Label>
                <Link href="/forgot-password" className="text-xs font-medium text-primary hover:text-primary/80">
                  {t("forgotPassword")}
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder={t("passwordPlaceholder")}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-11 pl-10 border-border bg-card focus-visible:border-primary focus-visible:ring-primary/20"
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="mt-2 h-11 w-full font-semibold text-sm gap-2 disabled:opacity-50"
              style={{ background: "linear-gradient(135deg, #075e54, #25d366)" }}
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  {t("signingIn")}
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  {t("signIn")}
                  <ArrowRight className="h-4 w-4" />
                </span>
              )}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {t("noAccount")}{" "}
            <Link
              href={inviteToken ? `/signup?invite=${encodeURIComponent(inviteToken)}` : "/signup"}
              className="font-semibold text-primary hover:text-primary/80"
            >
              {t("createAccount")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
