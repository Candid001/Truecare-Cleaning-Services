import React, { useRef, useState } from "react";
import { Play } from "lucide-react";

const reels = [
  { src: "/reelD.mp4", poster: "/reelD.jpg", title: "Meet Tommy", caption: "We show up, we clean it right, and we leave it spotless." },
  { src: "/reelA.mp4", poster: "/reelA.jpg", title: "Post-construction transformation", caption: "From builders' mess to move-in ready." },
  { src: "/reelB.mp4", poster: "/reelB.jpg", title: "We make them new", caption: "Empty rooms, spotless finish." },
];

const Reel = ({ r }) => {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      document.querySelectorAll("video[data-reel]").forEach((o) => o !== v && o.pause());
      v.play();
    } else v.pause();
  };
  return (
    <figure className="space-y-3">
      <div
        onClick={toggle}
        className="relative aspect-[9/16] rounded-2xl overflow-hidden bg-black cursor-pointer shadow-lg"
      >
        <video
          ref={ref}
          data-reel
          src={r.src}
          poster={r.poster}
          preload="none"
          playsInline
          controls={playing}
          onPlay={() => setPlaying(true)}
          onPause={() => {}}
          onEnded={() => setPlaying(false)}
          className="w-full h-full object-cover"
        />
        {!playing && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20">
            <span className="w-16 h-16 rounded-full bg-white/95 flex items-center justify-center shadow-lg">
              <Play className="text-btn-primary ml-1" size={28} fill="currentColor" />
            </span>
          </div>
        )}
      </div>
      <figcaption>
        <p className="font-semibold">{r.title}</p>
        <p className="text-sm text-grey-pri">{r.caption}</p>
      </figcaption>
    </figure>
  );
};

const ReelsSection = () => (
  <section className="bg-muted-blue">
    <div className="w-[92%] max-w-5xl mx-auto py-16 md:py-20">
      <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
        <p className="bg-white text-btn-primary font-medium text-sm w-fit px-3 py-1 rounded-sm mx-auto">
          See Our Work
        </p>
        <h2 className="font-semibold text-3xl md:text-[40px] leading-tight">
          Real Jobs. Real Results.
        </h2>
        <p className="text-grey-pri">
          Straight from our crew in Regina. Tap to watch.
        </p>
      </div>
      <div className="grid sm:grid-cols-3 gap-6 max-w-3xl sm:max-w-none mx-auto">
        {reels.map((r) => (
          <Reel key={r.src} r={r} />
        ))}
      </div>
    </div>
  </section>
);

export default ReelsSection;
