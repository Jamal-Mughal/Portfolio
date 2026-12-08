"use client";

import { useActionState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import type { PortfolioData } from "@/types/portfolio";
import { submitContactMessage, type ContactFormState } from "@/lib/actions/contact";
import { WHATSAPP_NUMBER, formatWhatsAppDisplay } from "@/lib/config/contact";

const initialState: ContactFormState = { success: false, message: "" };

export default function ContactSection({ profile }: { profile: PortfolioData["profile"] }) {
  const [state, formAction, isPending] = useActionState(submitContactMessage, initialState);

  return (
    <section id="contact" className="w-full max-w-4xl px-6 py-16">
      <h2 className="text-2xl font-semibold text-foreground sm:text-3xl">
        Contact
      </h2>
      <p className="mt-4 text-base text-muted">
        Feel free to reach out for opportunities or collaboration.
      </p>

      <div className="mt-6 flex flex-wrap gap-4">
        {profile?.email ? (<a href={`mailto:${profile.email}`} className="rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-accent-foreground hover:opacity-90">{profile.email}</a>) : null}
        {profile?.linkedinUrl ? (<a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="rounded-md border border-border px-5 py-2.5 text-sm text-foreground hover:border-accent hover:text-accent">LinkedIn</a>) : null}
        {profile?.githubUrl ? (<a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="rounded-md border border-border px-5 py-2.5 text-sm text-foreground hover:border-accent hover:text-accent">GitHub</a>) : null}
        {WHATSAPP_NUMBER ? (
          <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm text-foreground hover:border-accent hover:text-accent">
            <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
            {formatWhatsAppDisplay(WHATSAPP_NUMBER)}
          </a>
        ) : null}
      </div>

      <form action={formAction} className="mt-10 flex flex-col gap-4 rounded-xl border border-border bg-card p-6 shadow-sm shadow-black/10">
        <h3 className="text-lg font-medium text-foreground">Send a Message</h3>

        <div className="grid gap-4 sm:grid-cols-2">
          <input type="text" name="name" placeholder="Your name" required className="rounded-md border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none" />
          <input type="email" name="email" placeholder="Your email" required className="rounded-md border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none" />
        </div>

        <input type="text" name="subject" placeholder="Subject (optional)" className="rounded-md border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none" />

        <textarea name="message" placeholder="Your message" required rows={5} className="resize-none rounded-md border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:border-accent focus:outline-none" />

        <button type="submit" disabled={isPending} className="w-fit rounded-md bg-accent px-6 py-2.5 text-sm font-medium text-accent-foreground hover:opacity-90 disabled:opacity-50">
          {isPending ? "Sending..." : "Send Message"}
        </button>

        {state.message ? (
          <p className={state.success ? "text-sm text-accent" : "text-sm text-red-500"}>{state.message}</p>
        ) : null}
      </form>
    </section>
  );
}
