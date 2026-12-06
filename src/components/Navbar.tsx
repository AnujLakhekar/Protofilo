import { useState } from "react"
import { ArrowRight, Menu, X } from "lucide-react"
import { Button } from "../components/ui/button"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "../components/ui/navigation-menu"
import { useDevice } from "../hookes/useDevice"

const navbar_component = {
  navbar: {
    background_color: "#000000",
    brand: {
      text: "Anuj.",
      position: "left",
    },
    links: [
      {
        label: "Home",
      },
      {
        label: "About",
      },
      {
        label: "Project",
      },
    ],
    cta_button: {
      text: "GET TO KNOW",
      icon: "right_arrow",
      style: "pill_outline",
      position: "right",
    },
  },
}

export default function Navbar({ show }: { show: boolean }) {
  const { isMobile } = useDevice()
  const [menuOpen, setMenuOpen] = useState(false)

  if (!show) return null

  const { background_color, brand, links, cta_button } = navbar_component.navbar

  return (
    <header
      style={{ backgroundColor: background_color }}
      className="relative w-full text-white"
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:h-24 md:px-8">
        {/* Left: Brand */}
        <a
          href="#home"
          className="text-xl font-extrabold tracking-tight text-white uppercase"
        >
          {brand.text}
        </a>

        {isMobile ? (
          /* Mobile Hamburger Toggle */
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="p-2 text-neutral-300 transition-colors hover:text-white"
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        ) : (
          <>
            {/* Center: Desktop Links */}
            <NavigationMenu>
              <NavigationMenuList className="gap-8">
                {links.map((link) => (
                  <NavigationMenuItem key={link.label}>
                    <NavigationMenuLink
                      href={`#${link.label.toLowerCase()}`}
                      className="bg-transparent px-2 py-1 text-sm font-normal text-neutral-300 transition-colors hover:bg-transparent hover:text-white focus:bg-transparent focus:text-white"
                    >
                      {link.label}
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>

            {/* Right: Desktop Pill Outline Button */}
            <Button
              variant="outline"
              asChild
              className="h-auto rounded-full border border-white/60 bg-transparent px-6 py-2.5 text-xs font-medium tracking-wider text-white uppercase transition-colors hover:bg-white hover:text-black"
            >
              <a href="#contact" className="inline-flex items-center gap-2.5">
                <span>{cta_button.text}</span>
                {cta_button.icon === "right_arrow" && (
                  <ArrowRight className="h-3.5 w-3.5 stroke-[1.75]" />
                )}
              </a>
            </Button>
          </>
        )}
      </div>

      {/* Mobile Dropdown Panel */}
      {isMobile && menuOpen && (
        <div
          style={{ backgroundColor: background_color }}
          className="flex flex-col gap-5 border-t border-white/10 px-6 py-6"
        >
          <nav className="flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link.label}
                href={`#${link.label.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="text-base text-neutral-300 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <Button
            variant="outline"
            asChild
            className="h-auto w-fit rounded-full border border-white/60 bg-transparent px-6 py-2.5 text-xs font-medium tracking-wider text-white uppercase transition-colors hover:bg-white hover:text-black"
          >
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-2.5"
            >
              <span>{cta_button.text}</span>
              {cta_button.icon === "right_arrow" && (
                <ArrowRight className="h-3.5 w-3.5 stroke-[1.75]" />
              )}
            </a>
          </Button>
        </div>
      )}
    </header>
  )
}
