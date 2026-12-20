import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { overlordStyle } from "@/lib/overlordColor";
import { mediaUrl } from "@/src/services/api";

type OverlordAvatarProps = {
  name: string;
  avatar?: string | null;
  className?: string;
  // Alt text for a real photo; the coloured initial is decorative.
  alt?: string;
};

// The backend answers a missing avatar with its placeholder image.
const isPlaceholder = (avatar?: string | null) => !avatar || avatar.includes("placeholder");

// An overlord's photo, or without one its initial on the overlord's own
// colour, ringed in that colour either way. Size the initial with a text-*
// class in className.
export function OverlordAvatar({ name, avatar, className, alt = "" }: OverlordAvatarProps) {
  return (
    <Avatar
      style={overlordStyle(name)}
      className={cn("ring-2 ring-(--overlord)", className)}
      data-overlord-color=""
    >
      {!isPlaceholder(avatar) && <AvatarImage src={mediaUrl(avatar, "")} alt={alt} />}
      <AvatarFallback
        className="font-display bg-(--overlord) font-bold text-(--overlord-ink)"
        aria-hidden="true"
      >
        {name.trim().charAt(0).toUpperCase()}
      </AvatarFallback>
    </Avatar>
  );
}
