import Navbar from "./components/Navbar";
import { Ascii } from "ascii.rest/react";
import { tesseract } from "ascii.rest/pieces";
import {
  RotatingText,
  RotatingTextContainer,
} from "@animate-ui/react/primitives/texts/rotating";
import { useDevice } from "./hookes/useDevice";

export function Tagline({ elements }: { elements: string[] }) {
  return (
    <RotatingTextContainer text={elements}>
      <RotatingText />
    </RotatingTextContainer>
  );
}

const SPECIALTIES = [
  "Creating Website Design.",
  "Interactive Web Apps.",
  "Creative Development.",
  "UI/UX & Graphics.",
];

export default function App() {
  const { isMobile, isTablet } = useDevice();

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-black text-white">
      {/* Top Navbar */}
      <div className="fixed top-0 left-0 z-50 w-full">
        <Navbar show={true} />
      </div>

      {isMobile ? (
        /* MOBILE LAYOUT: ASCII centered upper, text anchored bottom-right */
        <section className="mx-auto flex h-full w-full flex-col justify-between px-5 pt-20 pb-8">
          <div className="flex flex-1 items-center justify-center overflow-hidden">
            <div className="scale-[0.65] sm:scale-75">
              <Ascii piece={tesseract} />
            </div>
          </div>

          <div className="flex flex-col items-end text-right">
            <div className="mb-2 text-base leading-snug font-normal tracking-tight text-neutral-200">
              <p>I&apos;m Specialized in</p>
              <div className="min-h-[1.4em] font-medium text-white">
                <Tagline elements={SPECIALTIES} />
              </div>
            </div>

            <h1 className="-mr-1 text-[22vw] leading-[0.82] font-bold tracking-tighter text-white uppercase select-none">
              ANUJ
            </h1>
          </div>
        </section>
      ) : (
        /* TABLET & PC LAYOUT: Side-by-side grid, ASCII left/top, Text bottom-right */
        <section className="mx-auto grid h-full max-w-7xl grid-cols-12 items-stretch px-8 pt-24 pb-10">
          {/* Left Side: ASCII Visual */}
          <div className="col-span-6 flex items-center justify-start">
            <div className={isTablet ? "scale-75 origin-left" : "scale-100"}>
              <Ascii piece={tesseract} />
            </div>
          </div>

          {/* Right Side: Anchored to Bottom-Right */}
          <div className="col-span-6 flex flex-col items-end justify-end text-right">
            <div className="mb-3 text-xl leading-snug font-normal tracking-tight text-neutral-200 lg:text-[26px]">
              <p>I&apos;m Specialized in</p>
              <div className="min-h-[1.4em] font-medium text-white">
                <Tagline elements={SPECIALTIES} />
              </div>
            </div>

            <h1 className="-mr-1 text-[12vw] leading-[0.82] font-bold tracking-tighter text-white uppercase select-none xl:text-[175px]">
              ANUJ
            </h1>
          </div>
        </section>
      )}
    </main>
  );
}
