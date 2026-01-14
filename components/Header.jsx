"use client";

import { RiArrowRightUpLine } from "react-icons/ri";
import { Link as ScrollLink } from "react-scroll";
import Link from "next/link";
import Logo from "./Logo";
import NavMobile from "./NavMobile";


const links = [
  { name: "Home", path: "home", isScroll: true },
  { name: "Sobre", path: "about", isScroll: true },
  { name: "EsferaNR6", path: "services", isScroll: true },
  { name: "Projetos", path: "projects", isScroll: true },
  { name: "Condições", path: "option", isScroll: true },
  { name: "Contato", path: "contact", isScroll: true },
];

const Header = () => {
  return (
    <header className="bg-primary py-4 sticky top-0 z-50">
      <div className="container mx-auto">
        <div className="flex items-center justify-between">
          <Logo />

          {/* Desktop Navigation - Hidden on mobile, visible on xl screens */}
          <nav className="hidden xl:flex items-center justify-between">
            {/* Menu */}
            <ul className="flex gap-2 text-white text-base font-medium">
              {links.map((link, index) => (
                <li key={index} className="text-white text-sm uppercase font-primary
                font-medium tracking-[1.2px] after:content-['/']
                after:mx-4 last:after:content-none after:text-accent">
                  <ScrollLink
                    to={link.path}
                    smooth
                    spy
                    className="cursor-pointer hover:text-accent transition-colors"
                    activeClass="text-accent"
                  >
                    {link.name}
                  </ScrollLink>
                </li>
              ))}
            </ul>

            {/* Botão Login */}
            <Link
              href="/login"
              className="group flex items-center justify-between bg-accent text-primary font-bold uppercase text-sm tracking-widest
              px-4 py-2 rounded shadow-md hover:bg-accent/90 transition-all ml-4"
            >
              Login
              <div className="w-11 h-11 bg-primary ml-2 flex items-center justify-center rounded">
                <RiArrowRightUpLine className="text-white text-xl group-hover:rotate-45 transition-all duration-200" />
              </div>
            </Link>

            {/* Botão WhatsApp */}
              </nav>

          {/* Mobile Navigation - Visible on mobile/tablet, hidden on xl screens */}
          <NavMobile />
        </div>
      </div>
    </header>
  );
};

export default Header;
