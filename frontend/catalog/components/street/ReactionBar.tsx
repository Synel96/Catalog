import "./reaction-bar.css";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { getPostReactions, toggleReaction } from "@/src/services/reactionService";
import type { ApiError, ReactionSummary, ReactionType } from "@/src/types/api";
import { useTranslation } from "react-i18next";

// Each reaction pill is tinted in its own colour (`tint`).
const REACTIONS: { type: ReactionType; label: string; icon: string; tint: string }[] = [
  { type: "purrfect", label: "Purrfect", icon: "/reactions/purrfect.webp", tint: "#ff8fb1" },
  { type: "hisss", label: "Hisss", icon: "/reactions/hiss.webp", tint: "#ff6b5e" },
  { type: "ekekekek", label: "Ekekekek", icon: "/reactions/ekekek.webp", tint: "#f5b83d" },
  { type: "nap", label: "Overnap", icon: "/reactions/overnap.webp", tint: "#7fb2f0" },
  // A paw burying it in the litter box.
  { type: "bury", label: "Bury", icon: "/reactions/bury.webp", tint: "#b08968" },
];

type ReactionBarProps = {
  postId: number;
  summary: ReactionSummary;
  // The reacting overlord's own reaction, highlighted.
  myReaction: ReactionType | null;
  // The overlord reacting; reactions are disabled without one.
  overlordId: number | null;
};

const BURST_MS = 900;

export function ReactionBar({ postId, summary, myReaction, overlordId }: ReactionBarProps) {
  const { t } = useTranslation();
  const [counts, setCounts] = useState(summary);
  const [mine, setMine] = useState(myReaction);
  const [synced, setSynced] = useState({ summary, myReaction });
  const [pending, setPending] = useState(false);
  // The button just pressed: plays its animation once (`burst`), then
  // stays still until the pointer leaves it (`calm`).
  const [burst, setBurst] = useState<ReactionType | null>(null);
  const [calm, setCalm] = useState<ReactionType | null>(null);
  const burstTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(burstTimer.current), []);

  // A feed refetch hands in fresh data; adopt it (during render rather
  // than in an effect: https://react.dev/learn/you-might-not-need-an-effect).
  if (summary !== synced.summary || myReaction !== synced.myReaction) {
    setSynced({ summary, myReaction });
    setCounts(summary);
    setMine(myReaction);
  }

  const react = async (type: ReactionType) => {
    if (!overlordId || pending) return;
    setCalm(type);
    setBurst(type);
    window.clearTimeout(burstTimer.current);
    burstTimer.current = window.setTimeout(() => setBurst(null), BURST_MS);

    setPending(true);
    try {
      const { status } = await toggleReaction(postId, overlordId, type);
      setMine(status === "unreacted" ? null : type);
      setCounts(await getPostReactions(postId));
    } catch (error) {
      toast.error((error as ApiError).detail);
    } finally {
      setPending(false);
    }
  };

  return (
    <div
      // Phones: big buttons in a row you swipe through, snapping into place
      // (the half-visible one at the edge shows there's more). From sm up
      // the whole row fits.
      className="flex snap-x snap-mandatory [scrollbar-width:none] gap-1.5 overflow-x-auto overscroll-x-contain pt-6 pb-1 sm:snap-none sm:gap-2 [&::-webkit-scrollbar]:hidden"
      role="group"
      aria-label={t("reactions.label")}
      title={overlordId ? undefined : t("reactions.needOverlord")}
    >
      {REACTIONS.map(({ type, label, icon, tint }) => {
        const count = counts[type] ?? 0;
        const selected = mine === type;
        return (
          <button
            key={type}
            type="button"
            onClick={() => react(type)}
            onPointerLeave={() => calm === type && setCalm(null)}
            disabled={!overlordId || pending}
            aria-pressed={selected}
            aria-label={`${label}${count ? ` (${count})` : ""}`}
            style={{ "--tint": tint } as CSSProperties}
            className={cn(
              "reaction-btn relative flex h-12 shrink-0 snap-start items-center justify-center gap-1 rounded-full bg-(--tint)/12 px-2.5 ring-1 ring-(--tint)/35 transition-[background-color,box-shadow] disabled:cursor-not-allowed disabled:opacity-60 sm:h-[52px] sm:px-3",
              "focus-visible:ring-ring/50 outline-none focus-visible:ring-3",
              selected
                ? "bg-(--tint)/40 shadow-[0_3px_10px_-4px_var(--tint)] ring-2 ring-(--tint)"
                : "[@media(hover:hover)]:hover:bg-(--tint)/25",
              type,
              burst === type && "burst",
              calm === type && "calm"
            )}
          >
            <img
              src={icon}
              alt=""
              className="h-9 w-16 object-contain sm:h-10 sm:w-[72px] dark:invert"
            />
            {count > 0 && (
              <span className="min-w-4 text-center text-sm font-bold tabular-nums">{count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
