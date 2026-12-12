import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { WORK_VIDEOS, type WorkVideoItem } from '../data/laundryData';

type VideoCategoryFilter =
  | 'All Videos'
  | 'Dry Cleaning & Stain Removal'
  | 'Our Laundromat Facility';

interface VideoCardProps {
  video: WorkVideoItem;
}

function VideoCard({ video }: VideoCardProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Lazy-load video source only when card nears the viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    if (!('IntersectionObserver' in window)) {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '200px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleTogglePlay = async () => {
    const vid = videoRef.current;
    if (!vid) return;

    if (vid.paused) {
      try {
        await vid.play();
        setIsPlaying(true);
      } catch {
        // Fallback if browser policy blocks unmuted playback
        vid.muted = true;
        setIsMuted(true);
        await vid.play().catch(() => {});
        setIsPlaying(!vid.paused);
      }
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setIsMuted(vid.muted);
  };

  return (
    <article
      ref={containerRef}
      className="group relative rounded-3xl transition-transform duration-200 hover:-translate-y-0.5"
    >
      {/* Subtle animated gradient border illuminated on hover/focus */}
      <div className="animated-border-track rounded-3xl border border-sky-100 p-[2px] shadow-[0_10px_32px_-18px_rgba(8,36,91,0.2)]">
        <div
          aria-hidden="true"
          className="animated-border-beam animated-border-beam-hover"
        />

        <div className="relative z-10 overflow-hidden rounded-[22px] bg-white">
          {/* Portrait-friendly 9:14 frame preserving full original video quality */}
          <div className="relative flex aspect-[9/12] max-h-[500px] w-full items-center justify-center bg-[#06183D]">
            <video
              ref={videoRef}
              src={shouldLoad ? video.src : undefined}
              preload="metadata"
              playsInline
              controls
              muted={isMuted}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onEnded={() => setIsPlaying(false)}
              aria-label={video.title}
              className="h-full w-full object-contain"
            />

            {/* Thumbnail play button overlay when paused */}
            {!isPlaying && (
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06183D]/70 via-transparent to-[#06183D]/20" />
            )}

            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? `Pause ${video.title}` : `Play ${video.title}`}
              className={`absolute left-1/2 top-1/2 z-10 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/60 bg-[#08245B]/85 text-white shadow-lg backdrop-blur-sm transition-all duration-200 hover:scale-105 hover:bg-[#0077CC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                isPlaying ? 'pointer-events-none opacity-0 group-hover:pointer-events-auto group-hover:opacity-90' : 'opacity-100'
              }`}
            >
              {isPlaying ? (
                <Pause className="h-7 w-7 fill-current" aria-hidden="true" />
              ) : (
                <Play className="ml-0.5 h-7 w-7 fill-current" aria-hidden="true" />
              )}
            </button>

            {/* Audio toggle button */}
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              className="absolute right-3 top-3 z-10 flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-full bg-[#06183D]/75 text-white backdrop-blur-sm transition-colors hover:bg-[#0077CC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="p-6">
            <div className="flex items-center gap-2 text-xs font-medium text-[#0077CC]">
              <span>{video.category}</span>
              <span className="text-slate-300" aria-hidden="true">
                ·
              </span>
              <span className="text-slate-500 tabular-nums">{video.durationLabel}</span>
            </div>

            <h3 className="font-display mt-2 text-xl font-bold text-[#08245B]">
              {video.title}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-slate-600">{video.description}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

export function VideoShowcaseSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<VideoCategoryFilter>('All Videos');

  const categories: VideoCategoryFilter[] = [
    'All Videos',
    'Dry Cleaning & Stain Removal',
    'Our Laundromat Facility',
  ];

  const visibleVideos =
    selectedCategory === 'All Videos'
      ? WORK_VIDEOS
      : WORK_VIDEOS.filter((v) => v.category === selectedCategory);

  return (
    <section
      id="our-work"
      className="border-t border-sky-100 bg-gradient-to-b from-[#F4F9FF] to-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#0077CC]">Real Store &amp; Garment Care</p>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-[#08245B] [text-wrap:balance] sm:text-4xl">
              See Our Work in Action
            </h2>
            <p className="mt-3 text-base text-slate-600 sm:text-lg">
              A closer look at how we care for your clothes.
            </p>
          </div>

          {/* Interactive category filter segmented control */}
          <div
            role="tablist"
            aria-label="Filter laundry work videos by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-sky-100 bg-white p-1.5"
          >
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 sm:text-sm ${
                    active
                      ? 'bg-[#08245B] text-white shadow-xs'
                      : 'text-slate-600 hover:bg-sky-50 hover:text-[#08245B]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visibleVideos.map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </div>
    </section>
  );
}
