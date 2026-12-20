import { PencilIcon } from "lucide-react";
import { useState } from "react";
import { ImageViewerDialog } from "@/components/common/ImageViewerDialog";
import { OVERLORD_PLACEHOLDER } from "@/components/street/media";
import { Button } from "@/components/ui/button";
import { mediaUrl } from "@/src/services/api";
import type { Overlord } from "@/src/types/api";
import { useTranslation } from "react-i18next";
import { OverlordTitle } from "./OverlordTitle";
import { OverlordAvatar } from "./OverlordAvatar";
import { overlordStyle } from "@/lib/overlordColor";

type ProfileHeaderProps = {
  overlord: Overlord;
  // Rendered next to the name: whisker toggle or an edit button.
  whisker?: React.ReactNode;
  onEdit?: () => void;
};

export function ProfileHeader({ overlord, whisker, onEdit }: ProfileHeaderProps) {
  const { t } = useTranslation();
  const [imageOpen, setImageOpen] = useState(false);

  return (
    <div
      style={overlordStyle(overlord.name)}
      className="bg-card ring-foreground/10 overflow-hidden rounded-2xl shadow-[0_10px_30px_-12px_var(--overlord)] ring-1"
    >
      {/* Cover band in the overlord's own colour. */}
      <div
        aria-hidden="true"
        className="paw-pattern relative h-24 bg-linear-to-br from-(--overlord) to-(--overlord)/45 text-(--overlord-ink) sm:h-28"
      />

      <div className="px-5 pb-5">
        <div className="flex flex-wrap items-end gap-4">
          <button
            type="button"
            onClick={() => setImageOpen(true)}
            aria-label={t("overlords.viewAvatar", { name: overlord.name })}
            className="-mt-12 rounded-full transition-[transform,filter] duration-300 hover:scale-105 hover:brightness-110 sm:-mt-14"
          >
            <OverlordAvatar
              name={overlord.name}
              avatar={overlord.avatar}
              className="ring-card! size-24 text-5xl ring-4 sm:size-28"
            />
          </button>

          <div className="min-w-0 flex-1 pt-2">
            <h2 className="text-3xl leading-tight font-bold">{overlord.name}</h2>
            <OverlordTitle title={overlord.title} className="text-sm" />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {whisker}
            {onEdit && (
              <Button variant="outline" size="sm" onClick={onEdit}>
                <PencilIcon /> {t("common.edit")}
              </Button>
            )}
          </div>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-2 text-sm sm:grid-cols-4">
          <Stat label={t("overlords.breedLabel")} value={overlord.breed || "—"} />
          {overlord.slave_name && <Stat label={t("profile.slave")} value={overlord.slave_name} />}
          <Stat
            label={t("whisker.whiskeredBy")}
            value={overlord.whiskered_by_count ?? 0}
            title={overlord.whiskered_by_names?.join(", ")}
          />
          <Stat
            label={t("whisker.whiskering")}
            value={overlord.whiskering_count ?? 0}
            title={overlord.whiskering_names?.join(", ")}
          />
        </dl>

        {overlord.bio && <p className="mt-4 whitespace-pre-line">{overlord.bio}</p>}
      </div>

      <ImageViewerDialog
        open={imageOpen}
        onOpenChange={setImageOpen}
        src={mediaUrl(overlord.avatar, OVERLORD_PLACEHOLDER)}
        alt={overlord.name}
      />
    </div>
  );
}

function Stat({ label, value, title }: { label: string; value: React.ReactNode; title?: string }) {
  return (
    <div
      className="flex min-w-0 flex-col-reverse rounded-xl bg-(--overlord)/15 px-3 py-2"
      title={title || undefined}
    >
      <dt className="text-muted-foreground text-xs font-semibold">{label}</dt>
      <dd className="truncate text-base font-bold">{value}</dd>
    </div>
  );
}
