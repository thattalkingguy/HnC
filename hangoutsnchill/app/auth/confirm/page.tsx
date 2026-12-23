"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

type ConfirmationState = "checking" | "success" | "error";

export default function ConfirmEmailPage() {
  const [product, setProduct] = useState<string | null>(null);
  const [state, setState] = useState<ConfirmationState>("checking");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("We're securely confirming your email address.");

  const dashboardUrl = product
    ? `/dashboard?product=${encodeURIComponent(product)}`
    : "/dashboard";

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setProduct(params.get("product"));

    let active = true;
    let completed = false;

    const finishConfirmation = async (userId: string, userEmail: string, confirmedAt?: string) => {
      if (completed || !confirmedAt) return;
      completed = true;

      const { data: userData, error: userError } = await supabase.auth.getUser();
      if (userError || !userData.user || userData.user.id !== userId) {
        if (active) {
          setState("error");
          setMessage("We couldn't verify this confirmation link. Please request a fresh email and try again.");
        }
        return;
      }

      const confirmedUser = userData.user;
      const fullName =
        typeof confirmedUser.user_metadata?.full_name === "string"
          ? confirmedUser.user_metadata.full_name
          : "";

      const username =
        confirmedUser.email?.split("@")[0]?.toLowerCase() || userId;

      const { error: profileError } = await supabase.from("profiles").upsert(
        {
          id: confirmedUser.id,
          full_name: fullName,
          username,
          role: "member",
          avatar_url: "",
          bio: "",
          country: "",
        },
        {
          onConflict: "id",
          ignoreDuplicates: true,
        }
      );

      if (profileError) {
        console.error("HnC confirmation profile setup:", profileError);
      }

      if (active) {
        setEmail(confirmedUser.email || userEmail);
        setState("success");
        setMessage("Your email address has been confirmed. Your HnC journey starts here.");
      }
    };

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        // Defer Supabase calls until after the auth callback has completed.
        Promise.resolve().then(() =>
          finishConfirmation(
            session.user.id,
            session.user.email || "",
            session.user.email_confirmed_at
          )
        );
      }
    });

    supabase.auth.getSession().then(({ data, error }) => {
      if (!active || completed) return;

      if (error || !data.session?.user) {
        setState("error");
        setMessage("This confirmation link may have expired or already been used. Request a new confirmation email to continue.");
        return;
      }

      void finishConfirmation(
        data.session.user.id,
        data.session.user.email || "",
        data.session.user.email_confirmed_at
      );
    });

    return () => {
      active = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F1E3] px-4 py-12">
      <section className="w-full max-w-2xl overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_80px_rgba(23,61,44,0.14)]">
        <header className="relative overflow-hidden bg-[#173D2C] px-8 py-9 text-center sm:px-12">
          <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border border-[#B99A55]/30" />
          <div className="pointer-events-none absolute -bottom-28 -left-16 h-56 w-56 rounded-full border border-[#B99A55]/20" />
          <div className="relative">
            <p className="text-4xl font-black tracking-[-0.08em] text-[#F7F1E3]">HnC</p>
            <p className="mt-2 text-[0.65rem] font-semibold uppercase tracking-[0.32em] text-[#D9C28A]">
              HangoutsNChill
            </p>
            <div className="mx-auto mt-6 h-px w-20 bg-[#B99A55]" />
            <p className="mt-4 text-xs font-medium uppercase tracking-[0.25em] text-[#E8DFC9]">
              Connect Before Buy
            </p>
          </div>
        </header>

        <div className="px-7 py-12 text-center sm:px-14 sm:py-16">
          {state === "checking" && (
            <>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F7F1E3]">
                <span className="h-8 w-8 animate-spin rounded-full border-[3px] border-[#D9C28A] border-t-[#173D2C]" />
              </div>
              <p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-[#987B3D]">
                One moment
              </p>
              <h1 className="mt-3 text-3xl font-black tracking-tight text-[#173D2C] sm:text-4xl">
                Confirming your email
              </h1>
              <p className="mx-auto mt-4 max-w-md leading-7 text-[#6B716B]">{message}</p>
            </>
          )}

          {state === "success" && (
            <>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF2EB] text-3xl text-[#173D2C]">
                ✓
              </div>
              <p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-[#987B3D]">
                Verification successful
              </p>
              <h1 className="mt-3 text-3xl font-black tracking-tight text-[#173D2C] sm:text-5xl">
                EMAIL CONFIRMED.
              </h1>
              <p className="mt-2 text-3xl font-black tracking-tight text-[#987B3D] sm:text-5xl">
                WELCOME HOME.
              </p>
              <p className="mx-auto mt-6 max-w-md leading-7 text-[#6B716B]">{message}</p>
              {email && (
                <p className="mt-3 break-all text-sm font-semibold text-[#173D2C]">{email}</p>
              )}
              <Link
                href={dashboardUrl}
                className="mt-9 inline-flex min-h-12 items-center justify-center rounded-full bg-[#173D2C] px-8 py-3 text-sm font-bold text-white transition hover:bg-[#24563E] focus:outline-none focus:ring-4 focus:ring-[#D9C28A]/60"
              >
                Continue to HnC
              </Link>
              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#987B3D]">
                Your next connection starts here.
              </p>
            </>
          )}

          {state === "error" && (
            <>
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FCEFEB] text-3xl text-[#9A3E2D]">
                !
              </div>
              <p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-[#987B3D]">
                Confirmation not completed
              </p>
              <h1 className="mt-3 text-3xl font-black tracking-tight text-[#173D2C] sm:text-4xl">
                Let's get you home.
              </h1>
              <p className="mx-auto mt-4 max-w-md leading-7 text-[#6B716B]">{message}</p>
              <Link
                href="/auth/login"
                className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-[#173D2C] px-8 py-3 text-sm font-bold text-white transition hover:bg-[#24563E]"
              >
                Go to Log In
              </Link>
              <p className="mt-5 text-sm text-[#6B716B]">
                Need another confirmation email? Return to sign up and try again.
              </p>
              <Link href="/auth/signup" className="mt-2 inline-block text-sm font-bold text-[#987B3D] underline underline-offset-4">
                Create account
              </Link>
            </>
          )}
        </div>

        <footer className="border-t border-[#EEE7D8] px-6 py-5 text-center text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-[#8A8D83]">
          HangoutsNChill · A place to connect, discover and grow
        </footer>
      </section>
    </main>
  );
}
