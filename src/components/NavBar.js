"use client";
import Image from "next/image";
import React from "react";
import assets from "../../public/assets/assets";
import { Link } from "../i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "next/navigation";
import BtnHoverAnimation from "./BtnHoverAnimation";

const NavBar = ({
  hoveredIndex,
  setHoveredIndex,
  activeIndex,
  setActiveIndex,
}) => {
  const t = useTranslations("NavBar");
  const locale = useLocale();
  const pathname = usePathname();

  const basePath = pathname.replace(/^\/(ar|en)/, "");

  const titles = [
    t("aboutBtn"),
    t("servicesBtn"),
    t("portfolioBtn"),
    t("contactBtn"),
  ];
  const currentIndex = hoveredIndex !== null ? hoveredIndex : activeIndex;

  return (
    <nav className="w-full py-6 relative z-50 px-4 sm:px-8">
      <div className="max-w-[2000px] mx-auto flex items-center justify-between">
        <Image
          src={assets.Logo}
          alt="Logo"
          className="h-8 sm:h-10 md:h-12 w-auto"
        />
        <div className="absolute left-1/2 -translate-x-1/2 hidden 910:flex items-center justify-center gap-4">
          {titles.map((title, index) => (
            <button
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={() => setActiveIndex(index)}
              className={`transition-opacity duration-300 cursor-pointer group ${
                currentIndex !== null
                  ? currentIndex === index
                    ? "opacity-100"
                    : "opacity-50"
                  : "opacity-100"
              } ${locale === "ar" ? "font-LamaSans" : ""}`}
            >
              <BtnHoverAnimation text={title} />
            </button>
          ))}
        </div>
        <div className="flex items-center justify-center gap-4">
          <Link
            href={basePath || "/"}
            locale="ar"
            className={`group hover:opacity-100 duration-200 transition-opacity sm:text-base text-sm ${
              locale === "ar" ? "opacity-100" : "opacity-50"
            }`}
          >
            <BtnHoverAnimation text={t("arBtn")} />
          </Link>
          <Link
            href={basePath || "/"}
            locale="en"
            className={`group hover:opacity-100 duration-200 transition-opacity sm:text-base text-sm ${
              locale === "en" ? "opacity-100" : "opacity-50"
            }`}
          >
            <BtnHoverAnimation text={t("enBtn")} />
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
