import Navbar from "./components/Navbar";
import PixelSnow from "./components/PixelSnow.tsx"; // Adjust import path if needed
import { Ascii } from "ascii.rest/react";
import { tesseract, torusKnot, blackHole } from "ascii.rest/pieces";
import {
  RotatingText,
  RotatingTextContainer,
} from "@animate-ui/react/primitives/texts/rotating";
import { useDevice } from "./hookes/useDevice";
import fallbackUser from "./dummy/user.json";
import ProjectsDisplay from "./components/projects";
import Services from "./components/Services";
import About from "./components/About";
import Contact from "./components/Contact";
import { useLoading } from "./provider/Loading_context";
import SKillUI from "./components/SkillUI";
import { useState } from "react";
import HakethonUi from "./components/Hackethon";

const PIECES = [
  { name: "TESSERACT // 4D", piece: tesseract },
  { name: "TORUS KNOT", piece: torusKnot },
  { name: "BLACK HOLE", piece: blackHole },
];

export function Tagline({ elements }: { elements: string[] }) {
  return (
    <RotatingTextContainer text={elements}>
      <RotatingText />
    </RotatingTextContainer>
  );
}

export default function App() {
  const { isMobile, isTablet } = useDevice();
  const [pieceIdx, setPieceIdx] = useState(0);
  const currentPiece = PIECES[pieceIdx];
  const { user } = useLoading();

  const activeUser = user ?? fallbackUser;

  const displayName =
    activeUser.personal.nickname || activeUser.personal.name.split(" ")[0];

  const specialties = [
    `${activeUser.personal.jobTitle}.`,
    "React & Next.js Apps.",
    "User Experiences.",
    "Clean UI & Scalable Code.",
  ];

  const cyclePiece = () => setPieceIdx((prev) => (prev + 1) % PIECES.length);

  return (
    <main className="relative min-h-dvh w-full overflow-x-hidden bg-black text-white">
      {/* Top Navbar */}
      <div className="fixed top-0 left-0 z-50 w-full">
        <Navbar show={true} />
      </div>

      {/* Hero Wrapper with Full-Viewport PixelSnow Background */}
      <div id="home" className="relative h-dvh w-full overflow-hidden">
        {/* Background Layer: Interactive Pixel Snow */}
        <div className="absolute inset-0 z-0">
          {/* 1. Softer, less crowded snow so ASCII stays crisp */}
          <PixelSnow
            color="#ffffff"
            variant="snowflake"
            density={0.32}
            speed={0.85}
            wind={0.2}
            flakeSize={0.9}
            pixelSize={3}
            glow={0.4}
            mouseInteraction
            sway={0.5}
            twinkle={0.35}
            accumulate={false}
            depth={0.7}
            brightness={0.75}
            fade={0}
            opacity={0.45}
            intro
            lightMode={false}
          />
        </div>

        {/* Bottom Edge Fade into Projects Section */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-24 bg-gradient-to-t from-black to-transparent" />

        {/* Foreground Content */}
        {/* Foreground Content */}
        {isMobile ? (
          /* MOBILE LAYOUT: Constrained ASCII upper stage, guaranteed visible name at bottom */
          <section className="pointer-events-none relative z-10 mx-auto flex h-full w-full flex-col justify-between px-5 pt-20 pb-7">
            {/* Upper ASCII Stage: flex-1 min-h-0 prevents pushing bottom text off-screen */}
            <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden">
              <button
                type="button"
                onClick={cyclePiece}
                aria-label="Switch ASCII geometry"
                className="pointer-events-auto group relative flex max-h-full flex-col items-center justify-center rounded-full bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.92)_35%,rgba(0,0,0,0.55)_65%,transparent_100%)] p-2 focus:outline-none"
              >
                <div className="scale-[0.55] text-white drop-shadow-[0_0_14px_rgba(255,255,255,0.25)] transition-transform duration-300 active:scale-[0.52]">
                  <Ascii piece={currentPiece.piece} />
                </div>
                <span className="-mt-6 font-mono text-[10px] tracking-widest text-neutral-400 uppercase transition-colors group-hover:text-white">
                  [ {currentPiece.name} — TAP TO MORPH ]
                </span>
              </button>
            </div>

            {/* Bottom-Right Name & Tagline: shrink-0 guarantees it never gets pushed off-screen */}
            <div className="shrink-0 flex flex-col items-end text-right">
              <div className="mb-1.5 text-sm leading-snug font-normal tracking-tight text-neutral-200">
                <p>I&apos;m Specialized in</p>
                <div className="min-h-[1.4em] font-medium text-white">
                  <Tagline elements={specialties} />
                </div>
              </div>

              <h1 className="text-[20vw] leading-[0.84] font-bold tracking-tighter text-white uppercase select-none">
                {displayName}
              </h1>
            </div>
          </section>
        ) : (
          /* TABLET & PC LAYOUT: Side-by-side grid, ASCII left, Text bottom-right */
          <section className="pointer-events-none relative z-10 mx-auto grid h-full max-w-7xl grid-cols-12 items-stretch px-8 pt-24 pb-10">
            {/* Left Side: Interactive ASCII Visual with radial mask so snow doesn't wash it out */}
            <div className="col-span-6 flex items-center justify-start">
              <button
                type="button"
                onClick={cyclePiece}
                aria-label="Switch ASCII geometry"
                className="pointer-events-auto group relative flex flex-col items-start justify-center rounded-full bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.92)_35%,rgba(0,0,0,0.55)_65%,transparent_100%)] p-8 focus:outline-none"
              >
                <div
                  className={`text-white drop-shadow-[0_0_14px_rgba(255,255,255,0.25)] transition-transform duration-300 ${
                    isTablet ? "origin-left scale-75" : "scale-100"
                  }`}
                >
                  <Ascii piece={currentPiece.piece} />
                </div>
                <span className="mt-3 font-mono text-[11px] tracking-widest text-neutral-400 uppercase transition-colors group-hover:text-white">
                  [ {currentPiece.name} — CLICK TO MORPH ]
                </span>
              </button>
            </div>

            {/* Right Side: Anchored to Bottom-Right */}
            <div className="col-span-6 flex flex-col items-end justify-end text-right">
              <div className="mb-3 text-xl leading-snug font-normal tracking-tight text-neutral-200 lg:text-[26px]">
                <p>I&apos;m Specialized in</p>
                <div className="min-h-[1.4em] font-medium text-white">
                  <Tagline elements={specialties} />
                </div>
              </div>

              <h1 className="-mr-1 text-[12vw] leading-[0.82] font-bold tracking-tighter text-white uppercase select-none xl:text-[175px]">
                {displayName}
              </h1>
            </div>
          </section>
        )}
      </div>

      {/* Projects Section */}
      <ProjectsDisplay />

      {/* Hackathon Section */}
      <HakethonUi />

      {/* Skills Section */}
      <SKillUI />

      {/* Services Accordion Section */}
      <Services />

      {/* About Me Section */}
      <About />

      {/* Contact / Let's Talk Footer Section */}
      <Contact />
    </main>
  );
}
