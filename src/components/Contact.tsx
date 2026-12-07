import { ArrowUpRight, Globe } from "lucide-react";
import { Blur } from "@animate-ui/react/primitives/effects/blur";
import { useLoading } from "../provider/Loading_context";
import fallbackUser from "../dummy/user.json";

const getSocialIcon = (url: string) => {
  if (url.includes("github")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    );
  }

  if (url.includes("linkedin")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    );
  }

  if (url.includes("x.com") || url.includes("twitter")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }

  return <Globe className="h-5 w-5" />;
};

const getSocialAriaLabel = (url: string) => {
  if (url.includes("github")) return "GitHub";
  if (url.includes("linkedin")) return "LinkedIn";
  if (url.includes("x.com") || url.includes("twitter")) return "X / Twitter";
  return "Social Link";
};

export default function Contact() {
  const { user } = useLoading();
  const activeUser = user ?? fallbackUser;

  return (
    <footer
      id="contact"
      className="w-full bg-black pt-20 pb-28 text-white md:pt-28 md:pb-36"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-6 text-center md:px-8">
        {/* Centered Row of Square Dark Social Tiles */}
        <Blur inView>
          <div className="mb-10 flex items-center justify-center gap-3.5 md:mb-12">
            {activeUser.personal.social.map((link) => (
              <a
                key={link}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={getSocialAriaLabel(link)}
                className="flex h-13 w-13 items-center justify-center bg-neutral-900 text-neutral-300 transition-all duration-300 hover:-translate-y-0.5 hover:bg-neutral-800 hover:text-white md:h-14 md:w-14"
              >
                {getSocialIcon(link)}
              </a>
            ))}
          </div>
        </Blur>

        {/* Oversized "Let's Talk ↗" Underlined CTA */}
        <Blur inView delay={120}>
          <a
            href={activeUser.contact.discord}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-4 border-b-2 border-white pb-2.5 text-5xl font-normal tracking-tight text-white transition-opacity duration-300 hover:opacity-80 sm:text-6xl md:gap-6 md:pb-3 md:text-7xl"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-11 w-11 stroke-[1.5] transition-transform duration-300 group-hover:translate-x-1.5 group-hover:-translate-y-1.5 sm:h-13 sm:w-13 md:h-16 md:w-16" />
          </a>
        </Blur>
      </div>
    </footer>
  );
}
