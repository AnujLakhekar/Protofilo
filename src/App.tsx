import Navbar from "./components/Navbar";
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

  // Fallback to dummy/user.json if Firestore document isn't returned
  const activeUser = user ?? fallbackUser;

  const displayName =
    activeUser.personal.nickname || activeUser.personal.name.split(" ")[0];

  const specialties = [
    `${activeUser.personal.jobTitle}.`,
    "React & Next.js Apps.",
    "User Experiences.",
    "Clean UI & Scalable Code.",
  ];

  return (
    <main className="relative min-h-dvh w-full overflow-x-hidden bg-black text-white">
      {/* Top Navbar */}
      <div className="fixed top-0 left-0 z-50 w-full">
        <Navbar show={true} />
      </div>

      {/* Hero Section */}
      {isMobile ? (
        /* MOBILE LAYOUT: ASCII centered upper, text anchored bottom-right */
        <section
          id="home"
          className="mx-auto flex h-dvh w-full flex-col justify-between px-5 pt-20 pb-8"
        >
          <button
            type="button"
            onClick={() => setPieceIdx((prev) => (prev + 1) % PIECES.length)}
            aria-label="Switch ASCII geometry"
            className="group relative flex flex-1 flex-col items-center justify-center overflow-hidden focus:outline-none"
          >
            <div className="scale-[0.65] transition-transform duration-300 active:scale-[0.62]">
              <Ascii piece={currentPiece.piece} />
            </div>
            <span className="mt-2 font-mono text-[10px] tracking-widest text-neutral-600 uppercase transition-colors group-hover:text-neutral-400">
              [ {currentPiece.name} — TAP TO MORPH ]
            </span>
          </button>

          <div className="flex flex-col items-end text-right">
            <div className="mb-2 text-base leading-snug font-normal tracking-tight text-neutral-200">
              <p>I&apos;m Specialized in</p>
              <div className="min-h-[1.4em] font-medium text-white">
                <Tagline elements={specialties} />
              </div>
            </div>

            <h1 className="-mr-1 text-[22vw] leading-[0.82] font-bold tracking-tighter text-white uppercase select-none">
              {displayName}
            </h1>
          </div>
        </section>
      ) : (
        /* TABLET & PC LAYOUT: Side-by-side grid, ASCII left, Text bottom-right */
        <section
          id="home"
          className="mx-auto grid h-dvh max-w-7xl grid-cols-12 items-stretch px-8 pt-24 pb-10"
        >
          {/* Left Side: ASCII Visual */}
          <div className="col-span-6 flex items-center justify-start">
            <div className={isTablet ? "origin-left scale-75" : "scale-100"}>
              <Ascii piece={tesseract} />
            </div>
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

      {/* Projects Section */}
      <ProjectsDisplay />


      {/* Hackethon Section */}
      <HakethonUi />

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
