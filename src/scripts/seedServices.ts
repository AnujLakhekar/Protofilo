import { doc, setDoc } from "firebase/firestore";
import { db } from "../lib/firebase";


export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  images: string[];
}

const DEFAULT_SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Full-Stack Web Development",
    description:
      "Building scalable, 60fps web applications with React, Next.js, TypeScript, and Node.js.",
    images: ["/wire.png", "/title.png"],
  },
  {
    number: "02",
    title: "UI/UX Design",
    description:
      "Designing websites and mobile apps with clean interfaces and intuitive user experience.",
    images: ["/wire.png"],
  },
  {
    number: "03",
    title: "Interactive & Creative Dev",
    description:
      "Crafting motion-driven interfaces, shaders, and interactive web experiences with GSAP and Three.js.",
    images: ["/wire.png"],
  },
  {
    number: "04",
    title: "Desktop & Game Engineering",
    description:
      "Developing cross-platform desktop tools in Rust/Tauri and 2D/3D games in Godot 4.",
    images: ["/wire.png"],
  },
];



export async function seedServices() {
  const ref = doc(db, "services", "main");
  await setDoc(ref, { items: DEFAULT_SERVICES }, { merge: true });
  console.log("Services seeded to services/main");
}
