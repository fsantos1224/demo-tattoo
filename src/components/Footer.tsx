'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#0b0b0c] text-neutral-400 pt-20 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand info */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <Image
                src="/images/logo-header.svg"
                alt="Tattooist X"
                width={194}
                height={42}
                className="h-9 w-auto"
              />
            </Link>
            <p className="text-sm leading-relaxed text-neutral-400 max-w-sm mb-8">
              Lorem ipsum dolor sit amet consectetur adipiscing elit aliquam mauris sed ma.
            </p>
            <div className="flex items-center gap-4 text-white">
              <Link
                href="https://facebook.com"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#F8133C] hover:border-[#F8133C] transition"
              >
                f
              </Link>
              <Link
                href="https://twitter.com"
                aria-label="Twitter"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#F8133C] hover:border-[#F8133C] transition"
              >
                t
              </Link>
              <Link
                href="https://instagram.com"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#F8133C] hover:border-[#F8133C] transition"
              >
                ig
              </Link>
              <Link
                href="https://youtube.com"
                aria-label="YouTube"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#F8133C] hover:border-[#F8133C] transition"
              >
                yt
              </Link>
            </div>
          </div>

          {/* Menu column */}
          <div>
            <h4 className="text-sm font-black uppercase tracking-widest text-white mb-6">
              Menu
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#about" className="hover:text-white transition">
                  About
                </Link>
              </li>
              <li>
                <Link href="#services" className="hover:text-white transition">
                  Services
                </Link>
              </li>
              <li>
                <Link href="#portfolio" className="hover:text-white transition">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="#shop" className="hover:text-white transition">
                  Shop
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-white transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Utility column */}
          <div>
            <h4 className="text-sm font-black uppercase tracking-widest text-white mb-6">
              Utility Pages
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="#" className="hover:text-white transition">
                  Style Guide
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition">
                  Licenses
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition">
                  Changelog
                </Link>
              </li>
              <li>
                <Link href="#" className="hover:text-white transition">
                  Password Protected
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter column */}
          <div>
            <h4 className="text-sm font-black uppercase tracking-widest text-white mb-6">
              Newsletter
            </h4>
            <p className="text-xs text-neutral-400 mb-4 leading-relaxed">
              Subscribe to get updates on flash days, guest spots, and exclusive merch.
            </p>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-[#F8133C]"
              />
              <button
                type="submit"
                className="w-full bg-[#F8133C] hover:bg-[#d90e32] text-white font-extrabold text-xs uppercase tracking-widest py-3.5 transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-neutral-500 gap-4">
          <p>
            Copyright © Mantena Tattoo Studio | Inspired by Tattooist X
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-neutral-400 transition">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-neutral-400 transition">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
