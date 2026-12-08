import { useState } from "react";
import { ArrowUpRight, Play } from "lucide-react";
import { Blur, Blurs } from "@animate-ui/react/primitives/effects/blur";
import { useLoading } from "../provider/Loading_context";
import fallbackUser from "../dummy/user.json";

export default function ProjectsDisplay() {
  const { user } = useLoading();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const activeUser = user ?? fallbackUser;
  const projects = activeUser.projects ?? [];
  const projectCount = String(projects.length).padStart(2, "0");

  if (projects.length === 0) return null;

  return (
    <section
      id="project"
      className="w-full bg-black py-16 text-white md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        {/* Section Header */}
        <Blur inView>
          <div className="mb-12 flex items-end justify-between border-b border-white/15 pb-4">
            <h2 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
               Works
            </h2>
            <span className="font-mono text-xs tracking-widest text-neutral-500">
              [ {projectCount} ]
            </span>
          </div>
        </Blur>

        {/* Proper 2-Column Responsive Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          <Blurs holdDelay={120} inView>
            {projects.map((project, idx) => {
              const isHovered = hoveredIdx === idx;
              const indexLabel = String(idx + 1).padStart(2, "0");
              const isOddLastCard =
                projects.length % 2 === 1 && idx === projects.length - 1;

              return (
                <a
                  key={`${project.name}-${idx}`}
                  href={project.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className={`group flex h-full flex-col border border-white/15 bg-neutral-950/60 transition-colors duration-300 hover:border-white/50 hover:bg-neutral-950 ${
                    isOddLastCard ? "md:col-span-2" : ""
                  }`}
                >
                  {/* Media Stage (16:10 on standard cards, 21:9 on wide featured card) */}
                  <div
                    className={`relative w-full overflow-hidden border-b border-white/15 bg-neutral-900 ${
                      isOddLastCard
                        ? "aspect-[16/10] md:aspect-[21/9]"
                        : "aspect-[16/10]"
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={project.name}
                      className={`h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-105 ${
                        isHovered && project.video ? "opacity-0" : "opacity-100"
                      }`}
                    />

                    {/* Hover Video Preview */}
                    {project.video && isHovered && (
                      <video
                        src={project.video}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    )}

                    {/* Top-Left Index Badge */}
                    <span className="absolute top-3 left-3 border border-white/15 bg-black/75 px-2.5 py-1 font-mono text-[11px] tracking-widest text-neutral-300 backdrop-blur-md">
                      {indexLabel}
                    </span>

                    {/* Video Indicator Badge (if video exists) */}
                    {project.video && !isHovered && (
                      <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 border border-white/15 bg-black/75 px-2.5 py-1 font-mono text-[10px] tracking-wider text-neutral-300 uppercase backdrop-blur-md">
                        <Play className="h-2.5 w-2.5 fill-current" />
                        Preview
                      </span>
                    )}
                  </div>

                  {/* Always-Visible Card Details */}
                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="font-mono text-[11px] tracking-widest text-neutral-500 uppercase">
                            {project.dates}
                          </p>
                          <h3 className="mt-1 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                            {project.name}
                          </h3>
                        </div>

                        <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 bg-black text-neutral-300 transition-all duration-300 group-hover:border-white group-hover:bg-white group-hover:text-black">
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </span>
                      </div>

                      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-neutral-400">
                        {project.description}
                      </p>
                    </div>

                    {/* Tags Footer */}
                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-white/15 bg-black/80 px-2.5 py-1 font-mono text-[11px] tracking-wider text-neutral-300 uppercase"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              );
            })}
          </Blurs>
        </div>
      </div>
    </section>
  );
}
