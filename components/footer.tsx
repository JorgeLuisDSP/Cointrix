import Link from "next/link"

const footerLinks = {
  Investing: [
    "Automated Investing",
    "Stock Investing",
    "Explore all investments",
    "Retirement",
    "College",
    "Socially Responsible",
    "Pricing",
  ],
  Save: ["Cash", "ATM Locator"],
  Bonds: ["Automated Bond Ladder", "Automated Bond Portfolio"],
  About: ["Newsroom", "Reviews", "Careers", "Legal", "Security", "Sitemap"],
}

export function Footer() {
  return (
    <footer className="py-16 bg-background border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Link Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-foreground mb-4">{category}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Brand Column */}
          <div className="col-span-2 sm:col-span-3 lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-primary-foreground">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
                  <path d="M8 12l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="text-lg font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>Cointrix</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Be the first one to know about offers, news, giveaways and events
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-5">
              <SocialIcon label="Medium">
                <span className="text-xs font-bold">M</span>
              </SocialIcon>
              <SocialIcon label="Instagram">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
                </svg>
              </SocialIcon>
              <SocialIcon label="LinkedIn">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </SocialIcon>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">Cointrix Copyrights</p>
          <p className="text-sm text-muted-foreground">2025</p>
        </div>
      </div>
    </footer>
  )
}

function SocialIcon({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <Link
      href="#"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-card text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-colors"
    >
      {children}
    </Link>
  )
}
