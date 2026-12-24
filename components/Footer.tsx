import { ArrowUp } from "lucide-react";
import { navItems, site } from "@/data/portfolio";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line py-8">
      <div className="container-x flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <p className="font-display font-semibold">{site.name}</p>
          <p className="mt-1 text-sm text-muted">
            © {year} {site.name}. All rights reserved.
          </p>
        </div>

        <nav aria-label="Footer" className="hidden lg:block">
          <ul className="flex gap-5 text-sm text-muted">
            {navItems.slice(1).map((item) => (
              <li key={item.id}>
                <a href={item.href} className="transition-colors hover:text-fg">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <SocialLinks />
          <a href="#home" aria-label="Back to top" className="btn-ghost !min-h-[44px] !w-11 !p-0">
            <ArrowUp className="h-[1.125rem] w-[1.125rem]" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
