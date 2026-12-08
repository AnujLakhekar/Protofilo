import { MapPin, Calendar } from "lucide-react";
import { Blur, Blurs } from "@animate-ui/react/primitives/effects/blur";
import { useDevice } from "../hookes/useDevice";
import { useLoading } from "../provider/Loading_context";
import fallbackUser from "../dummy/user.json";

export default function HakethonUi() {
  const { isMobile } = useDevice();
  const { user } = useLoading();

  const activeUser = user ?? fallbackUser;
  const hackathons = activeUser.hackathons ?? [];

  if (hackathons.length === 0) return null;

  return (
    <section
      id="hackathons"
      className="w-full bg-black py-16 text-white md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        {/* Section Header */}
        <Blur inView>
          <div className="mb-10 flex items-end justify-between border-b border-white/10 pb-4">
            <h2 className="text-xs font-medium tracking-widest text-neutral-400 uppercase">
              Hackathons
            </h2>
            <span className="text-xs text-neutral-500">
              {String(hackathons.length).padStart(2, "0")}
            </span>
          </div>  
        </Blur>

        {/* Hackathons List */}
        <Blurs
          holdDelay={100}
          inView
          className="divide-y divide-white/15 border-t border-b border-white/15"
        >
          {hackathons.map((hack, idx) => (
            <div
              key={`${hack.name}-${idx}`}
              className={`group flex flex-col justify-between gap-6 py-7 transition-colors hover:bg-neutral-950/70 md:px-4 ${
                isMobile ? "" : "md:flex-row md:items-center"
              }`}
            >
              {/* Left: Logo + Title + Description */}
              <div className="flex items-start gap-4 sm:gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden border border-white/15 bg-neutral-950 p-1.5">
                  <img
                    src={hack.logo}
                    alt={hack.name}
                    className="h-full w-full object-contain grayscale transition-all duration-300 group-hover:grayscale-0"
                  />
                </div>

                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs text-neutral-500">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                      {hack.name}
                    </h3>
                  </div>

                  <p className="max-w-2xl text-sm leading-relaxed text-neutral-400">
                    {hack.description}
                  </p>
                </div>
              </div>

              {/* Right: Date & Location Metadata */}
              <div
                className={`flex shrink-0 flex-wrap gap-3 text-xs tracking-wider text-neutral-400 uppercase ${
                  isMobile ? "pl-16" : "md:flex-col md:items-end md:gap-2"
                }`}
              >
                <span className="inline-flex items-center gap-1.5 border border-white/10 bg-neutral-950 px-3 py-1.5 font-mono text-[11px] text-neutral-300">
                  <Calendar className="h-3.5 w-3.5 text-neutral-500" />
                  {hack.date}
                </span>

                <span className="inline-flex items-center gap-1.5 text-[11px] text-neutral-400">
                  <MapPin className="h-3.5 w-3.5 text-neutral-500" />
                  {hack.location}
                </span>
              </div>
            </div>
          ))}
        </Blurs>
      </div>
    </section>
  );
}
