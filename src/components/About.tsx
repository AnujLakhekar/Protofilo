import { ArrowRight } from "lucide-react";
import { Blur } from "@animate-ui/react/primitives/effects/blur";
import { Button } from "./ui/button";
import { useDevice } from "../hookes/useDevice";
import { useLoading } from "../provider/Loading_context";
import fallbackUser from "../dummy/user.json";

const getShortSocialLabel = (url: string) => {
  if (url.includes("github")) return "GH";
  if (url.includes("linkedin")) return "LN";
  if (url.includes("x.com") || url.includes("twitter")) return "TW";
  if (url.includes("discord")) return "DC";
  return "SC";
};

export default function About() {
  const { isMobile } = useDevice();
  const { user } = useLoading();

  const activeUser = user ?? fallbackUser;

  return (
    <section
      id="about"
      className="w-full bg-black py-16 text-white md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div
          className={`grid items-stretch gap-10 ${
            isMobile ? "grid-cols-1" : "grid-cols-12 gap-12 lg:gap-16"
          }`}
        >
          {/* Left Column: Heading, Bio Paragraphs, Resume CTA & Socials */}
          <div
            className={`flex flex-col justify-between ${
              isMobile ? "order-2" : "col-span-6"
            }`}
          >
            <div>
              <Blur inView>
                <h2 className="mb-8 text-4xl font-semibold tracking-tight text-white sm:text-5xl md:mb-10 md:text-6xl">
                  About Me
                </h2>
              </Blur>

              <Blur inView delay={100}>
                <div className="space-y-5 text-sm leading-relaxed text-neutral-300 sm:text-base">
                  <p>
                    I&apos;m a{" "}
                    <span className="font-semibold text-white">
                      {activeUser.personal.jobTitle}
                    </span>{" "}
                    focused on{" "}
                    <span className="font-semibold text-white">
                      React, Next.js, and Interactive Web Design
                    </span>
                    . {activeUser.about.content}
                  </p>

                  <p className="text-neutral-400">
                    {activeUser.personal.description}
                  </p>
                </div>
              </Blur>
            </div>

            {/* Bottom Row: VIEW RESUME Button (Left) + Short Social Codes (Right) */}
            <Blur inView delay={180}>
              <div className="mt-10 flex items-center justify-between pt-4 md:mt-14">
                <Button
                  variant="outline"
                  className="h-auto rounded-full border border-white/60 bg-transparent px-6 py-2.5 text-xs font-medium tracking-wider text-white uppercase transition-colors hover:bg-white hover:text-black"
                >
                  <a
                    href={activeUser.personal.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5"
                  >
                    <span>VIEW RESUME</span>
                    <ArrowRight className="h-3.5 w-3.5 stroke-[1.75]" />
                  </a>
                </Button>

                <div className="flex items-center gap-5 text-xs font-medium tracking-widest text-neutral-300 uppercase">
                  {activeUser.personal.social.map((link) => (
                    <a
                      key={link}
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-white"
                    >
                      {getShortSocialLabel(link)}
                    </a>
                  ))}
                </div>
              </div>
            </Blur>
          </div>

          {/* Right Column: Monochrome Portrait */}
          <div
            className={`flex items-center justify-end ${
              isMobile ? "order-1" : "col-span-6"
            }`}
          >
            <Blur inView delay={120} className="w-full">
              <div className="aspect-[4/3] w-full overflow-hidden bg-neutral-950 md:aspect-[5/4]">
                <img
                  src={activeUser.personal.image}
                  alt={activeUser.personal.name}
                  className="h-full w-full object-cover grayscale contrast-110 transition-transform duration-700 ease-out hover:scale-103"
                />
              </div>
            </Blur>
          </div>
        </div>
      </div>
    </section>
  );
}
