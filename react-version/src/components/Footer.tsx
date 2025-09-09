import React from "react";
import { Link } from "react-router-dom";
import { Linkedin, Facebook, Twitter, Instagram, Youtube, Share2 } from "lucide-react";

const SOCIAL = [
  { Icon: Linkedin, href: "https://www.linkedin.com/company/adminbyrequest/", label: "LinkedIn" },
  { Icon: Facebook, href: "https://www.facebook.com/adminbyrequest/", label: "Facebook" },
  { Icon: Twitter, href: "https://twitter.com/AdminByRequest", label: "Twitter" },
  { Icon: Share2, href: "https://www.reddit.com/user/adminbyrequest", label: "Reddit" },
  { Icon: Instagram, href: "https://www.instagram.com/adminbyrequest/", label: "Instagram" },
  { Icon: Youtube, href: "https://www.youtube.com/channel/UC38USHCOrP4jAD3PHl1md0Q", label: "YouTube" },
];

export const Footer: React.FC = () => {
  return (
    <footer
      className="border-t"
      style={{
        backgroundColor: "var(--e-global-color-text)", // #000
        borderColor: "var(--e-global-color-secondary)", // #F07057
        paddingTop: 20,
        paddingBottom: 10,
      }}
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Row 1: Logo + Socials (50/50 on desktop, stacked on mobile) */}
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <Link to="/" aria-label="Admin By Request">
            <img
              // Use the ABR logo from public folder
              src="/abr-logo-white.png"
              alt="Admin By Request"
              className="h-7 w-auto"
            />
          </Link>

          <ul className="flex items-center gap-2">
            {SOCIAL.map(({ Icon, href, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-sm transition-transform duration-200 hover:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                  style={{
                    backgroundColor: "var(--e-global-color-secondary)", // #F07057
                    // match Elementor's dark surface offset
                    // Tailwind ring colors via inline so they follow vars
                    boxShadow: "0 0 0 0 rgba(0,0,0,0)", // reset
                  }}
                >
                  <Icon className="h-5 w-5 text-white" aria-hidden="true" />
                  <span className="sr-only">{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Row 2: © on left, links on right (reversed on mobile per Elementor) */}
        <div className="mt-6 flex flex-col-reverse items-center justify-between gap-4 sm:mt-4 sm:flex-row">
          {/* Elementor uses uppercase w/ tracking for accent headings.
              Their copyright is uppercase in your snippet. */}
          <p
            className="px-2"
            style={{
              fontSize: "15px",
              color: "#4A4A4A",
              textTransform: "uppercase",
              letterSpacing: "var(--e-global-typography-accent-letter-spacing)", // 10px
            }}
          >
            © 2024 ADMIN BY REQUEST
          </p>

          <nav aria-label="Footer links">
            <ul className="flex flex-wrap items-center justify-center gap-2 text-xs font-light tracking-wider sm:gap-4">
              <li>
                <a className="transition-colors hover:text-white" href="/en/data-processing-agreement" style={{ color: "#4A4A4A" }}>
                  Data Processing
                </a>
              </li>
              <li className="hidden text-neutral-600 sm:inline">|</li>
              <li>
                <a className="transition-colors hover:text-white" href="/en/terms-conditions" style={{ color: "#4A4A4A" }}>
                  Terms &amp; Conditions
                </a>
              </li>
              <li className="hidden text-neutral-600 sm:inline">|</li>
              <li>
                <a className="transition-colors hover:text-white" href="/en/privacy" style={{ color: "#4A4A4A" }}>
                  Privacy Policy
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
};
