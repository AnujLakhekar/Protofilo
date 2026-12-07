import { useState } from "react";
import { Menu, X } from "lucide-react";

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "../components/ui/navigation-menu";
import { useDevice } from "../hookes/useDevice";
import { useLoading } from "../provider/Loading_context";
import fallbackUser from "../dummy/user.json";

const getSocialLabel = (url: string) => {
  if (url.includes("github")) return "GitHub";
  if (url.includes("linkedin")) return "LinkedIn";
  if (url.includes("x.com") || url.includes("twitter")) return "X";
  if (url.includes("discord")) return "Discord";
  return "Social";
};

export default function Navbar({ show = true }: { show?: boolean }) {
  const { isMobile } = useDevice();
  const { user } = useLoading();
  const [menuOpen, setMenuOpen] = useState(false);

  if (!show) return null;

  const activeUser = user ?? fallbackUser;

  const navLinks = [
    { label: "Home", href: "#home", external: false },
    ...activeUser.personal.social.map((link) => ({
      label: getSocialLabel(link),
      href: link,
      external: true,
    })),
  ];

  return (
    <header className="relative w-full bg-black text-white">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:h-24 md:px-8">
        {/* Left: Avatar + Name */}
        <a href="#home" className="flex items-center gap-3">
          {activeUser.personal.image && (
            <img
              src={activeUser.personal.image}
              alt={activeUser.personal.name}
              className="h-9 w-9 rounded-full border border-white/20 object-cover"
            />
          )}
          <span className="text-xl font-extrabold tracking-tight text-white uppercase">
            {activeUser.personal.name}.
          </span>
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
          /* Center: Dynamic Links from Firestore / fallback */
          <NavigationMenu>
            <NavigationMenuList className="gap-8">
              {navLinks.map((item) => (
                <NavigationMenuItem key={item.label}>
                  <NavigationMenuLink
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    className="bg-transparent px-2 py-1 text-sm font-normal text-neutral-300 transition-colors hover:bg-transparent hover:text-white focus:bg-transparent focus:text-white"
                  >
                    {item.label}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        )}
      </div>

      {/* Mobile Dropdown Panel */}
      {isMobile && menuOpen && (
        <div className="flex flex-col gap-5 border-t border-white/10 bg-black px-6 py-6">
          <nav className="flex flex-col gap-4">
            {navLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? "_blank" : undefined}
                rel={item.external ? "noopener noreferrer" : undefined}
                onClick={() => setMenuOpen(false)}
                className="text-base text-neutral-300 transition-colors hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
