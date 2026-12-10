"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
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
  User,
  Users,
  Zap,
} from "lucide-react";

export default function SignupPage() {
  return (
    <Suspense fallback={null}>
      <SignupPageInner />
    </Suspense>
  );
}

function SignupPageInner() {
  const searchParams = useSearchParams();
  const inviteToken = searchParams.get("invite");
  const t = useTranslations("SignupPage");

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const supabase = createClient();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (password !== confirmPassword) { setError(t("passwordsMismatch")); return; }
    if (password.length < 6) { setError(t("passwordTooShort")); return; }
    setLoading(true);
    const next = inviteToken ? `/join/${encodeURIComponent(inviteToken)}` : "/dashboard";
    const emailRedirectTo = `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`;
    const { error } = await supabase.auth.signUp({
      email, password,
      options: { data: { full_name: fullName }, emailRedirectTo },
    });
    if (error) { setError(error.message); setLoading(false); return; }
    setSuccess(true);
    setLoading(false);
  };

  const perks = [
    { icon: MessageCircle, text: "Shared WhatsApp inbox for your team" },
    { icon: Users, text: "Contacts, tags & custom fields" },
    { icon: Zap, text: "No-code automations & broadcasts" },
    { icon: Shield, text: "Secure, self-hosted, MIT licensed" },
  ];

  if (success) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="w-full max-w-sm text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl"
            style={{ background: "linear-gradient(135deg, #075e54, #25d366)" }}>
            <CheckCircle2 className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">{t("checkEmailTitle")}</h2>
          <p className="text-muted-foreground text-sm mb-8">
            {t.rich("checkEmailDesc", {
              email,
              strong: (chunks) => <span className="font-semibold text-foreground">{chunks}</span>,
            })}
          </p>
          <Link href={inviteToken ? `/login?invite=${encodeURIComponent(inviteToken)}` : "/login"}>
            <Button variant="outline" className="w-full h-11 font-semibold">
              {t("backToSignIn")}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      {/* Left — branding */}
      <div className="hidden lg:flex lg:w-[45%] flex-col justify-between relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #075e54 0%, #128c7e 50%, #25d366 100%)" }}>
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
            Start managing<br />conversations today.
          </h1>
          <p className="text-white/70 text-base mb-10">
            Set up your shared inbox in minutes. No credit card required.
          </p>
          <div className="space-y-3">
            {perks.map(({ icon: Icon, text }) => (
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
            <span className="text-xs text-white/50">Free to self-host · Full ownership · Open source</span>
          </div>
        </div>
      </div>

      {/* Right — form */}
      <div className="flex flex-1 flex-col items-center justify-center bg-background px-6 py-12">
        <div className="w-full max-w-sm">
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
              {inviteToken ? t("titleJoin") : "Create your account"}
            </h2>
            <p className="text-muted-foreground text-sm">
              {inviteToken ? t("descJoin") : "Get started with WaCRM for free"}
            </p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <div className="space-y-1.5">
              <Label htmlFor="fullName" className="text-sm font-medium text-foreground">
                {t("fullNameLabel")}
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="fullName" type="text"
                  placeholder={t("fullNamePlaceholder")}
                  value={fullName} onChange={(e) => setFullName(e.target.value)}
                  required
                  className="h-11 pl-10 border-border bg-card focus-visible:border-primary focus-visible:ring-primary/20"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-sm font-medium text-foreground">
                {t("emailLabel")}
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email" type="email"
                  placeholder={t("emailPlaceholder")}
                  value={email} onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11 pl-10 border-border bg-card focus-visible:border-primary focus-visible:ring-primary/20"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-sm font-medium text-foreground">
                {t("passwordLabel")}
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password" type="password"
                  placeholder={t("passwordPlaceholder")}
                  value={password} onChange={(e) => setPassword(e.target.value)}
                  required
                  className="h-11 pl-10 border-border bg-card focus-visible:border-primary focus-visible:ring-primary/20"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="confirmPassword" className="text-sm font-medium text-foreground">
                {t("confirmPasswordLabel")}
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="confirmPassword" type="password"
                  placeholder={t("confirmPasswordPlaceholder")}
                  value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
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
                  {t("creating")}
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  {t("submit")}
                  <ArrowRight className="h-4 w-4" />
                </span>
              )}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            {t("haveAccount")}{" "}
            <Link
              href={inviteToken ? `/login?invite=${encodeURIComponent(inviteToken)}` : "/login"}
              className="font-semibold text-primary hover:text-primary/80"
            >
              {t("signIn")}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
