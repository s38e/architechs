"use client";
import Image from "next/image";
import React from "react";
import assets from "../../public/assets/assets";
import { Link } from "../i18n/navigation";
import { useLocale } from "next-intl";
import { usePathname } from "next/navigation";

const NavBar = ({
  hoveredIndex,
  setHoveredIndex,
  activeIndex,
  setActiveIndex,
}) => {
  const locale = useLocale();
  const pathname = usePathname();

  const basePath = pathname.replace(/^\/(ar|en)/, "");

  const titles = ["About Us", "Services", "Portfolio", "Contact"];
  const currentIndex = hoveredIndex !== null ? hoveredIndex : activeIndex;

  return (
    <nav className="w-full py-6 relative z-50">
      <div className="max-w-[2000px] mx-auto flex items-center justify-between">
        <Image src={assets.Logo} alt="Logo" className="h-12 w-auto" />
        <div className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center gap-4">
          {titles.map((title, index) => (
            <button
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => setActiveIndex(index)}
              className={`transition-opacity duration-300 cursor-pointer ${
                currentIndex !== null
                  ? currentIndex === index
                    ? "opacity-100"
                    : "opacity-50"
                  : "opacity-100"
              } `}
            >
              {title}
            </button>
          ))}
        </div>
        <div className="flex items-center justify-center gap-4">
          <Link
            href={basePath || "/"}
            locale="ar"
            className={`${locale === "ar" ? "opacity-100" : "opacity-50"}`}
          >
            AR
          </Link>
          <Link
            href={basePath || "/"}
            locale="en"
            className={`${locale === "en" ? "opacity-100" : "opacity-50"}`}
          >
            EN
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
