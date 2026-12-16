import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LANGUAGES, type LanguageCode } from "@/lib/lessons";
import { loadProfile, saveProfile } from "@/lib/profile";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/setup")({
  head: () => ({
    meta: [
      { title: "About you — Hello English" },
      {
        name: "description",
        content: "Tell us your name and the language you know, so English is explained in your own language.",
      },
      { property: "og:title", content: "About you — Hello English" },
      {
        property: "og:description",
        content: "Choose the language you know and start learning English.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Setup,
});

function Setup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [language, setLanguage] = useState<LanguageCode | null>(null);

  useEffect(() => {
    const saved = loadProfile();
    if (saved) {
      setName(saved.name);
      setLanguage(saved.language);
    }
  }, []);

  const trimmed = name.trim();
  const canContinue = trimmed.length > 0 && language !== null;

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (!canContinue || language === null) return;
    saveProfile({ name: trimmed, language });
    void navigate({ to: "/lessons" });
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col px-6 pb-10 pt-10">
      <p className="font-display text-sm font-semibold text-primary">Step 1 of 1</p>
      <h1 className="mt-1 text-3xl font-bold">Nice to meet you!</h1>
      <p className="mt-2 text-muted-foreground">Tell us a little about you to get started.</p>

      <form onSubmit={onSubmit} className="mt-8 flex flex-1 flex-col">
        <label htmlFor="name" className="font-display text-lg font-semibold">
          What is your name?
        </label>
        <Input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          autoComplete="given-name"
          maxLength={40}
          className="mt-2 h-14 rounded-2xl border-2 bg-card px-4 text-lg md:text-lg"
        />

        <p id="language-label" className="mt-8 font-display text-lg font-semibold">
          Which language do you know?
        </p>
        <div role="radiogroup" aria-labelledby="language-label" className="mt-2 grid gap-3">
          {LANGUAGES.map((l) => {
            const selected = language === l.code;
            return (
              <button
                key={l.code}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setLanguage(l.code)}
                className={cn(
                  "grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border-2 bg-card px-4 py-3 text-start transition-all",
                  selected ? "border-primary bg-secondary shadow-soft" : "border-border",
                )}
              >
                <span className="text-3xl" aria-hidden>
                  {l.flag}
                </span>
                <span className="min-w-0">
                  <span className="block text-lg font-bold" lang={l.code}>
                    {l.native}
                  </span>
                  <span className="block text-sm text-muted-foreground">{l.name}</span>
                </span>
                <span
                  className={cn(
                    "flex size-7 shrink-0 items-center justify-center rounded-full border-2",
                    selected ? "border-primary bg-primary text-primary-foreground" : "border-input",
                  )}
                >
                  {selected && <Check className="size-4" />}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-auto pt-8">
          <Button type="submit" variant="playful" size="xl" className="w-full" disabled={!canContinue}>
            Continue <ArrowRight />
          </Button>
        </div>
      </form>
    </main>
  );
}
