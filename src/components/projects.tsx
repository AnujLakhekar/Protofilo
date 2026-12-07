import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Blur, Blurs } from "@animate-ui/react/primitives/effects/blur";
import { useDevice } from "../hookes/useDevice";
import { useLoading } from "../provider/Loading_context";
import fallbackUser from "../dummy/user.json";

export default function ProjectsDisplay() {
  const { isMobile } = useDevice();
  const { user } = useLoading();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const activeUser = user ?? fallbackUser;
  const projectCount = String(activeUser.projects.length).padStart(2, "0");

  return (
    <section
      id="project"
      className="w-full bg-black py-16 text-white md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        {/* Subtle Section Header with Blur */}
        <Blur inView>
          <div className="mb-10 flex items-end justify-between border-b border-white/10 pb-4">
            <h2 className="text-xs font-medium tracking-widest text-neutral-400 uppercase">
              Projects
            </h2>
            <span className="text-xs text-neutral-500">{projectCount}</span>
          </div>
        </Blur>

        {/* 2-Column Showcase Grid with Staggered Blurs */}
        <Blurs
          holdDelay={120}
          inView
          className={`grid ${
            isMobile ? "grid-cols-1 gap-6" : "grid-cols-2 gap-6 lg:gap-8"
          }`}
        >
          {activeUser.projects.map((project, idx) => {
            const isHovered = hoveredIdx === idx;

            return (
              <a
                key={project.name}
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="group relative block aspect-[16/10] w-full overflow-hidden bg-neutral-950"
              >
                {/* Cover Image */}
                <div className="flex h-full w-full bg-neutral-950 p-1">
                  <img
                    src={project.image}
                    alt={project.name}
                    className={`w-auto object-contain transition-transform duration-700 ease-out group-hover:scale-110 ${
                      isHovered && project.video ? "opacity-0" : "opacity-100"
                    }`}
                  />
                </div>

                {/* Hover Video Preview */}
                {project.video && isHovered && (
                  <video
                    src={project.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 h-full w-full object-cover transition-opacity duration-300"
                  />
                )}

                {/* Bottom Gradient & Project Info on Hover */}
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/25 to-transparent p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <div className="flex items-end justify-between gap-4">
                    <div>
                      <p className="text-xs tracking-wider text-neutral-400 uppercase">
                        {project.dates}
                      </p>
                      <h3 className="mt-1 text-xl font-semibold tracking-tight text-white">
                        {project.name}
                      </h3>
                      <p className="mt-1 line-clamp-2 max-w-md text-sm text-neutral-300">
                        {project.description}
                      </p>
                    </div>

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/40 bg-black/50 text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  {/* Tags */}
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/15 bg-black/60 px-2.5 py-0.5 text-[11px] text-neutral-300 backdrop-blur-sm"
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
    </section>
  );
}
