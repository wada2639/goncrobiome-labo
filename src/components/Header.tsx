"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-[var(--color-primary-light)]">
      <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/logo/logo.png"
            alt="Microbiome Labo"
            width={120}
            height={50}
            className="object-contain h-12 w-auto"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/" className="hover:text-[var(--color-primary)] transition-colors">
            ホーム
          </Link>
          <Link href="/diagnosis" className="hover:text-[var(--color-primary)] transition-colors">
            腸活診断
          </Link>
          <Link href="/column" className="hover:text-[var(--color-primary)] transition-colors">
            コラム
          </Link>
          <Link
            href="/diagnosis"
            className="bg-[var(--color-accent)] text-white px-4 py-2 rounded-full font-bold hover:opacity-90 transition-opacity"
          >
            無料で診断する
          </Link>
        </nav>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="メニューを開く"
        >
          <span className="block w-6 h-0.5 bg-[var(--color-text)] mb-1.5" />
          <span className="block w-6 h-0.5 bg-[var(--color-text)] mb-1.5" />
          <span className="block w-6 h-0.5 bg-[var(--color-text)]" />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <nav className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-4 text-sm font-medium">
          <Link href="/" onClick={() => setMenuOpen(false)} className="hover:text-[var(--color-primary)]">ホーム</Link>
          <Link href="/diagnosis" onClick={() => setMenuOpen(false)} className="hover:text-[var(--color-primary)]">腸活診断</Link>
          <Link href="/column" onClick={() => setMenuOpen(false)} className="hover:text-[var(--color-primary)]">コラム</Link>
          <Link
            href="/diagnosis"
            onClick={() => setMenuOpen(false)}
            className="bg-[var(--color-accent)] text-white px-4 py-2 rounded-full font-bold text-center"
          >
            無料で診断する
          </Link>
        </nav>
      )}
    </header>
  );
}
