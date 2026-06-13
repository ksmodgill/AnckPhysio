"use client";

import { useRef } from "react";
import {
  ChatCircleIcon as WhatsAppIcon,
  ListIcon as MenuIcon,
  MapPinIcon as LocationIcon,
  PhoneIcon
} from "@phosphor-icons/react";
import { clinic, directionsUrl, navItems, whatsappUrl } from "@/lib/clinic-data";

export function MobileMenu() {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const ctaIconClass = "shrink-0 transition duration-200 ease-out group-hover:scale-110";

  const closeMenu = () => {
    if (menuRef.current) {
      menuRef.current.open = false;
    }
  };

  return (
    <details ref={menuRef} className="relative lg:hidden">
      <summary className="grid h-11 w-11 cursor-pointer list-none place-items-center rounded-full border border-slate-200 bg-white text-slate-900 [&::-webkit-details-marker]:hidden">
        <span className="sr-only">Open mobile menu</span>
        <MenuIcon aria-hidden="true" weight="bold" className="h-5 w-5" />
      </summary>
      <div className="fixed left-0 right-0 top-20 border-t border-slate-100 bg-white shadow-xl">
        <div className="section-shell grid gap-2 py-5">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              className="rounded-2xl px-4 py-3 text-sm font-semibold text-[#334155] transition hover:bg-[#ECFEFF] hover:text-[#0F766E]"
            >
              {item.label}
            </a>
          ))}
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
              className="group inline-flex min-h-11 items-center justify-center rounded-full bg-[#0F766E] px-5 text-sm font-semibold !text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#115E59] focus-visible:outline-[#0F766E] active:translate-y-0"
            >
              <WhatsAppIcon aria-hidden="true" weight="regular" className={`mr-2 h-6 w-6 ${ctaIconClass}`} />
              WhatsApp
            </a>
            <a
              href={clinic.primaryPhone.href}
              onClick={closeMenu}
              className="group inline-flex min-h-11 items-center justify-center rounded-full border border-[#0F766E] bg-transparent px-5 text-sm font-semibold text-[#0F766E] transition duration-200 hover:-translate-y-0.5 hover:bg-[#ECFEFF] active:translate-y-0"
            >
              <PhoneIcon aria-hidden="true" weight="regular" className={`mr-2 h-6 w-6 ${ctaIconClass}`} />
              Call Now
            </a>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#0F766E] bg-transparent px-5 text-sm font-semibold text-[#0F766E] transition hover:-translate-y-0.5 hover:bg-[#ECFEFF] active:translate-y-0"
            >
              <LocationIcon aria-hidden="true" weight="regular" className={`mr-2 h-6 w-6 ${ctaIconClass}`} />
              Directions
            </a>
          </div>
        </div>
      </div>
    </details>
  );
}
