import React from 'react';

interface StaticVideoBackgroundProps {
  src: string;
}

export function StaticVideoBackground({ src }: StaticVideoBackgroundProps) {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden z-[1] pointer-events-none select-none bg-[#080808]">
      <video
        src={src}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        crossOrigin="anonymous"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover opacity-90 pointer-events-none select-none"
      />
      {/* Interaction blocker shield and cinematic vignette */}
      <div className="absolute inset-0 z-10 pointer-events-none select-none bg-gradient-to-t from-black/80 via-transparent to-black/30" />
    </div>
  );
}
