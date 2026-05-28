"use client";

import Link from "next/link";
import { Menu } from "lucide-react";
import { useState } from "react";
import { navItems } from "../data/site";
import { SocialDrawer } from "./SocialDrawer";
import { ThemeToggle } from "./ThemeToggle";

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="navbar">
        <Link href="/" className="brand" aria-label="SwaggyChris home">
          <img src="/swaggychris-logo-small.webp" alt="" />
          <span>
            <strong>SwaggyChris</strong>
            <small>Official Portfolio</small>
          </span>
        </Link>

        <nav className={mobileOpen ? "navLinks mobileOpen" : "navLinks"} aria-label="Main navigation">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="navActions">
          <ThemeToggle />
          <button className="desktopSocialButton" type="button" onClick={() => setDrawerOpen(true)}>
            Socials
          </button>
          <button
            className="mobileMenuButton"
            type="button"
            aria-label="Open menu"
            onClick={() => setMobileOpen((value) => !value)}
          >
            <Menu size={20} />
          </button>
        </div>
      </header>
      <SocialDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
}
