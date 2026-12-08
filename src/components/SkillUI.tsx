import { memo } from "react";
import { useLoading } from "../provider/Loading_context";
import { Blur } from "@animate-ui/react/primitives/effects/blur";
import fallbackUser from "../dummy/user.json";

const SkillTag = memo(function SkillTag({ skill }: { skill: string }) {
  return (
    <button
      type="button"
      className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-none border border-white/20 bg-neutral-950 px-4 text-xs font-medium tracking-wider text-neutral-100 uppercase transition-[colors,transform] duration-150 hover:border-white hover:bg-white hover:text-black active:scale-95"
    >
      <span>{skill}</span>
    </button>
  );
});

export default function SkillUI() {
  const { user } = useLoading();
  const activeUser = user ?? fallbackUser;
  const skills = activeUser.skills ?? [];

  if (skills.length === 0) return null;

  return (
    <section
      id="skills"
      className="relative w-full overflow-hidden bg-black py-16 text-white md:py-24"
    >
      {/* Top & Bottom Edge Fade */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black to-transparent" />

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8">
        <Blur inView>
          <div className="mb-8 flex items-end justify-between border-b border-white/15 pb-4">
            <h2 className="text-xs font-medium tracking-widest text-neutral-300 uppercase">
              Tech Stack &amp; Skills
            </h2>
            <span className="text-xs text-neutral-400">
              {String(skills.length).padStart(2, "0")}
            </span>
          </div>
        </Blur>

        <div className="flex flex-wrap gap-2.5 sm:gap-3">
          {skills.map((skill, idx) => (
            <SkillTag key={`${skill}-${idx}`} skill={skill} />
          ))}
        </div>
      </div>
    </section>
  );
}
