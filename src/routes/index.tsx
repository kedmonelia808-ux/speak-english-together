import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import books from "@/assets/books.asset.json";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hello English — Learn English in your own language" },
      {
        name: "description",
        content:
          "Learn everyday English sentences with translations in your own language and audio for correct pronunciation. The first 15 sentences are free.",
      },
      { property: "og:title", content: "Hello English — Learn English in your own language" },
      {
        property: "og:description",
        content: "Friendly English lessons for beginners, with audio. Start free.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Welcome,
});

function Welcome() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center px-6 pb-10 pt-8 text-center">
      <p className="rounded-full bg-sun px-4 py-1.5 font-display text-sm font-semibold text-sun-foreground">
        👋 Hello English
      </p>

      <img
        src={books.url}
        alt="A colorful stack of books with the letters A, B, C and a Hello speech bubble"
        width={900}
        height={900}
        fetchPriority="high"
        className="mt-4 aspect-square w-full max-w-xs rounded-[2rem] object-cover"
      />

      <h1 className="mt-6 text-4xl font-bold leading-tight">
        Welcome! Let's learn <span className="text-primary">English</span> together
      </h1>
      <p className="mt-3 text-lg text-muted-foreground">
        Simple everyday sentences, explained in your own language. Tap to hear how each one sounds.
      </p>

      <div className="mt-auto w-full pt-8">
        <Link to="/setup" className={cn(buttonVariants({ variant: "playful", size: "xl" }), "w-full")}>
          Start <ArrowRight />
        </Link>
        <p className="mt-5 text-sm font-semibold text-muted-foreground">
          Your first 15 sentences are free
        </p>
      </div>
    </main>
  );
}
