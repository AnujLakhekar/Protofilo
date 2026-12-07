import * as React from "react";
import { Plus, Minus } from "lucide-react";
import { Accordion as AccordionPrimitive } from "radix-ui";
import { AnimatePresence, motion } from "motion/react";
import { Blur } from "@animate-ui/react/primitives/effects/blur";
import { useDevice } from "../hookes/useDevice";
import { useLoading } from "../provider/Loading_context";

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

export default function Services() {
  const { isMobile } = useDevice();
  const [openItem, setOpenItem] = React.useState<string>("02");

  const { services } = useLoading();
  const servicesList = services.length > 0 ? services : DEFAULT_SERVICES;

  return (
    <section
      id="services"
      className="w-full bg-black py-16 text-white md:py-24"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        {/* Section Heading */}
        <Blur inView>
          <h2 className="mb-12 text-4xl font-semibold tracking-tight text-white sm:text-5xl md:mb-16 md:text-6xl">
            My Services
          </h2>
        </Blur>

        {/* Self-Contained Animated Accordion */}
        <AccordionPrimitive.Root
          type="single"
          collapsible
          value={openItem}
          onValueChange={setOpenItem}
          className="w-full divide-y divide-white/15 border-t border-b border-white/15"
        >
          {servicesList.map((service) => {
            const isOpen = openItem === service.number;

            return (
              <AccordionPrimitive.Item
                key={service.number}
                value={service.number}
                className="group transition-colors duration-300 data-[state=open]:bg-neutral-900/85"
              >
                <AccordionPrimitive.Header className="w-full">
                  <AccordionPrimitive.Trigger className="flex w-full cursor-pointer items-center justify-between px-4 py-6 text-left transition-colors md:px-6 md:py-7">
                    <div className="flex items-center gap-8 sm:gap-16 md:gap-28">
                      {/* Number Index (01, 02, ...) */}
                      <span className="font-mono text-sm text-neutral-500 md:text-base">
                        {service.number}
                      </span>

                      {/* Service Title */}
                      <span className="text-lg font-medium tracking-tight text-white sm:text-xl md:text-2xl">
                        {service.title}
                      </span>
                    </div>

                    {/* Plus / Minus Icon Toggle */}
                    <span className="ml-4 shrink-0 text-neutral-300">
                      {isOpen ? (
                        <Minus className="h-5 w-5" />
                      ) : (
                        <Plus className="h-5 w-5" />
                      )}
                    </span>
                  </AccordionPrimitive.Trigger>
                </AccordionPrimitive.Header>

                {/* Motion Expandable Content */}
                <AccordionPrimitive.Content forceMount asChild>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: 0.3,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <div className="px-4 pb-8 md:px-6">
                          <div className="pl-12 sm:pl-20 md:pl-34">
                            <p className="max-w-xl text-sm leading-relaxed text-neutral-400 md:text-base">
                              {service.description}
                            </p>

                            {/* Preview Thumbnails Row */}
                            {service.images?.length > 0 && (
                              <div
                                className={`mt-6 grid gap-4 ${
                                  isMobile
                                    ? "grid-cols-1"
                                    : "max-w-lg grid-cols-2"
                                }`}
                              >
                                {service.images.map((src, i) => (
                                  <div
                                    key={i}
                                    className="aspect-[16/10] overflow-hidden bg-neutral-950"
                                  >
                                    <img
                                      src={src}
                                      alt={`${service.title} preview ${i + 1}`}
                                      className="h-full w-full object-cover"
                                    />
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </AccordionPrimitive.Content>
              </AccordionPrimitive.Item>
            );
          })}
        </AccordionPrimitive.Root>
      </div>
    </section>
  );
}
