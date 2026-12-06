import React from 'react';

export function YouTubeBackground({
  videoId,
  uncropped = false,
}: {
  videoId: string;
  uncropped?: boolean;
}) {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden z-[1] pointer-events-none select-none bg-[#080808]">
      <iframe
        src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3&disablekb=1&fs=0&autohide=1`}
        allow="autoplay; encrypted-media; picture-in-picture"
        tabIndex={-1}
        aria-hidden="true"
        className={
          uncropped
            ? 'absolute inset-0 w-full h-full opacity-90 pointer-events-none select-none border-0'
            : 'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[105vw] h-[59.0625vw] min-h-[105vh] min-w-[186.67vh] object-cover opacity-85 pointer-events-none select-none border-0'
        }
      />
      {/* Interaction blocker shield and cinematic vignette */}
      <div className="absolute inset-0 z-10 pointer-events-none select-none bg-gradient-to-t from-black/80 via-transparent to-black/30" />
    </div>
  );
}
