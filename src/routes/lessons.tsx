import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Lock, Volume2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  PACKS,
  PACK_PRICE_USD,
  PACK_SIZE,
  findLanguage,
  isPackUnlocked,
  nextLockedPack,
  type Language,
  type Pack,
} from "@/lib/lessons";
import { useProfile } from "@/lib/profile";
import { speakEnglish } from "@/lib/speech";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/lessons")({
  validateSearch: (search: Record<string, unknown>): { pack?: number } => {
    const pack = Number(search["pack"]);
    return Number.isInteger(pack) && pack > 1 ? { pack } : {};
  },
  head: () => ({
    meta: [
      { title: "Lessons — Hello English" },
      {
        name: "description",
        content:
          "English sentences for home, business, travel and more, with translations and audio. Packs of 15 sentences.",
      },
      { property: "og:title", content: "Lessons — Hello English" },
      {
        property: "og:description",
        content: "Listen to each English sentence and read it in your own language.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Lessons,
});

// Bought packs will come from the learner's account once payments are switched on.
const PURCHASED_PACK_IDS: readonly string[] = [];

function Lessons() {
  const { profile, ready } = useProfile();
  const navigate = useNavigate();
  const search = Route.useSearch();
  const index = Math.min(Math.max((search.pack ?? 1) - 1, 0), PACKS.length - 1);
  const pack = PACKS[index];
  const language = findLanguage(profile?.language);

  useEffect(() => {
    if (ready && !profile) void navigate({ to: "/setup", replace: true });
  }, [ready, profile, navigate]);

  if (!profile || !language || !pack) {
    return <main className="min-h-dvh" aria-busy="true" />;
  }

  const unlocked = isPackUnlocked(index, PURCHASED_PACK_IDS);
  const upNext = unlocked ? nextLockedPack(index, PURCHASED_PACK_IDS) : undefined;

  return (
    <main className="mx-auto min-h-dvh max-w-md pb-12">
      <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-5 pt-6">
        <div className="min-w-0">
          <h1 className="truncate text-2xl font-bold">Hi, {profile.name}! 👋</h1>
          <p className="text-sm text-muted-foreground">Tap the speaker to listen</p>
        </div>
        <Link
          to="/setup"
          aria-label={`Change language, now ${language.name}`}
          className="shrink-0 rounded-full border-2 border-border bg-card px-3 py-1.5 text-sm font-bold"
        >
          {language.flag} {language.native}
        </Link>
      </header>

      <nav aria-label="Lesson packs" className="mt-5 flex gap-2 overflow-x-auto px-5 pb-2">
        {PACKS.map((p, i) => {
          const active = i === index;
          const open = isPackUnlocked(i, PURCHASED_PACK_IDS);
          return (
            <Link
              key={p.id}
              to="/lessons"
              search={i === 0 ? {} : { pack: i + 1 }}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex shrink-0 items-center gap-1.5 rounded-full border-2 px-4 py-2 text-sm font-bold transition-colors",
                active
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground",
              )}
            >
              <span aria-hidden>{p.emoji}</span>
              {p.topic.split(" ")[0]}
              {!open && <Lock className="size-3.5" aria-label="locked" />}
            </Link>
          );
        })}
      </nav>

      <section className="px-5">
        <div
          className="mt-3 rounded-3xl p-5 text-foreground"
          style={{ backgroundColor: `color-mix(in oklab, var(--${pack.color}) 30%, white)` }}
        >
          <p className="text-sm font-bold">
            Pack {index + 1} · {PACK_SIZE} sentences ·{" "}
            {index === 0 ? "Free" : unlocked ? "Unlocked" : `$${PACK_PRICE_USD}`}
          </p>
          <h2 className="mt-1 text-2xl font-bold">
            <span aria-hidden>{pack.emoji}</span> {pack.topic}
          </h2>
          <p className="mt-1 text-sm">{pack.description}</p>
        </div>

        {unlocked ? (
          <>
            <SentenceList pack={pack} language={language} />
            {upNext && <LockedPack pack={upNext} />}
          </>
        ) : (
          <LockedPack pack={pack} />
        )}
      </section>
    </main>
  );
}

function SentenceList({ pack, language }: { pack: Pack; language: Language }) {
  const [speaking, setSpeaking] = useState<number | null>(null);

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  function listen(i: number, text: string) {
    setSpeaking(i);
    const ok = speakEnglish(text, () => setSpeaking((current) => (current === i ? null : current)));
    if (!ok) {
      setSpeaking(null);
      toast.error("Sorry, this device can't play audio here.");
    }
  }

  return (
    <ol className="mt-4 grid gap-3">
      {pack.sentences.map((s, i) => (
        <li
          key={s.en}
          className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-3xl border-2 border-border bg-card p-4"
        >
          <div className="min-w-0">
            <p className="text-xs font-bold text-muted-foreground">{i + 1}</p>
            <p lang="en" className="font-display text-2xl font-semibold leading-snug">
              {s.en}
            </p>
            <p
              lang={language.code}
              dir={language.rtl ? "rtl" : "ltr"}
              className="mt-1.5 text-lg text-muted-foreground"
            >
              {s.translations[language.code]}
            </p>
          </div>
          <button
            type="button"
            onClick={() => listen(i, s.en)}
            aria-label={`Listen: ${s.en}`}
            aria-pressed={speaking === i}
            className={cn(
              "flex size-14 shrink-0 items-center justify-center rounded-full transition-all active:scale-95",
              speaking === i
                ? "animate-pulse bg-primary text-primary-foreground"
                : "bg-secondary text-primary",
            )}
          >
            <Volume2 className="size-7" />
          </button>
        </li>
      ))}
    </ol>
  );
}

function LockedPack({ pack }: { pack: Pack }) {
  return (
    <div
      data-testid={`locked-${pack.id}`}
      className="mt-4 rounded-3xl border-2 border-border bg-card p-6 text-center"
    >
      <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-sun text-sun-foreground">
        <Lock className="size-8" />
      </div>
      <h3 className="mt-4 text-2xl font-bold capitalize">
        <span aria-hidden>{pack.emoji}</span> {pack.topic}
      </h3>
      <p className="mt-2 font-bold text-muted-foreground">{PACK_SIZE} sentences · Locked</p>

      <ul aria-hidden className="mt-5 grid gap-2 text-start">
        {pack.sentences.slice(0, 3).map((s) => (
          <li key={s.en} className="rounded-2xl bg-muted px-4 py-3">
            <span className="font-display text-lg font-semibold blur-[5px] select-none">
              {s.en}
            </span>
          </li>
        ))}
      </ul>

      <Button
        variant="playful"
        size="xl"
        className="mt-6 w-full"
        onClick={() =>
          toast("Payments aren't switched on yet. This pack will be available to buy soon.")
        }
      >
        Unlock for ${PACK_PRICE_USD}
      </Button>
      <p className="mt-4 text-sm text-muted-foreground">One-time payment · Yours to keep</p>
    </div>
  );
}
