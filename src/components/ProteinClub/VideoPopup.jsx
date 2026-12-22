import { useEffect, useState } from "react";
import { PlayCircle, X } from "lucide-react";

/**
 * Full-screen video popup. Closes on the X button, a click outside the video
 * or the Escape key. If the video file cannot be loaded, the poster is shown
 * with a "coming soon" note instead of a broken player.
 */
export default function VideoPopup({ open, onClose, src, poster, title }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    setFailed(false);

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-[100001] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-protein-dark shadow-2xl"
      >
        <div className="flex items-center justify-between gap-3 px-4 py-3 text-white sm:px-5">
          <p className="flex min-w-0 items-center gap-2 text-sm font-extrabold sm:text-base">
            <PlayCircle size={20} className="shrink-0 text-theme-sparkle" />
            <span className="truncate">{title}</span>
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
          >
            <X size={18} />
          </button>
        </div>

        <div className="relative aspect-video w-full bg-black">
          {failed ? (
            <>
              {poster && <img src={poster} alt="" className="h-full w-full object-cover opacity-40" />}
              <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
                <PlayCircle size={56} className="text-theme-sparkle" />
                <p className="mt-3 text-lg font-extrabold">Video coming soon</p>
                <p className="mt-1 max-w-sm text-sm text-white/80">
                  We&apos;re preparing a short walkthrough. Check back shortly!
                </p>
              </div>
            </>
          ) : (
            <video
              key={src}
              src={src}
              poster={poster}
              controls
              autoPlay
              playsInline
              onError={() => setFailed(true)}
              className="h-full w-full"
            />
          )}
        </div>
      </div>
    </div>
  );
}
