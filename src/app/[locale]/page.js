"use client";
import Image from "next/image";
import NavBar from "../../components/NavBar";
import assets from "../../../public/assets/assets";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import InfiniteMarquee from "../../components/InfiniteMarquee";
import { Link } from "../../i18n/navigation";
import BtnHoverAnimation from "../../components/BtnHoverAnimation";
import { useLocale, useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations("HomePage");
  const locale = useLocale();

  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [activeIndex, setActiveIndex] = useState(null);
  const [isLargeScreen, setIsLargeScreen] = useState(false);

  const sections = [
    { title: t("Btns.aboutBtn"), icon: assets.AboutIcon },
    { title: t("Btns.servicesBtn"), icon: assets.ServicesIcon },
    { title: t("Btns.portfolioBtn"), icon: assets.PortfolioIcon },
    { title: t("Btns.contactBtn"), icon: assets.ContactIcon },
  ];

  const partners = [
    { logo: assets.Partner01 },
    { logo: assets.Partner02 },
    { logo: assets.Partner03 },
    { logo: assets.Partner04 },
    { logo: assets.Partner05 },
    { logo: assets.Partner06 },
    { logo: assets.Partner01 },
    { logo: assets.Partner02 },
    { logo: assets.Partner03 },
    { logo: assets.Partner04 },
    { logo: assets.Partner05 },
    { logo: assets.Partner06 },
  ];

  useEffect(() => {
    const handleResize = () => {
      setIsLargeScreen(window.innerWidth >= 1280);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getCurrentIndex = () => {
    return hoveredIndex !== null ? hoveredIndex : activeIndex;
  };

  return (
    <>
      <main className="flex flex-col items-center xl:items-start w-full h-dvh justify-between pb-10 relative">
        <NavBar
          hoveredIndex={hoveredIndex}
          setHoveredIndex={setHoveredIndex}
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
        />

        <div className="max-w-[2000px] w-full mx-auto grid grid-cols-1 xl:grid-cols-2 px-4 sm:px-8 gap-10 items-start 3xl:gap-20 overflow-y-auto">
          {/* -------- Left side -------- */}
          <div className="flex flex-col items-center xl:items-start justify-center gap-8 sm:gap-15 3xl:gap-20 w-full">
            <div className="flex flex-col items-center xl:items-start justify-center gap-4">
              <h1
                className={`text-2xl xxs:text-3xl sm:text-4xl md:text-5xl 2xl:text-6xl 3xl:text-7xl text-[#4D504E] text-center xl:text-start  ${
                  locale === "ar"
                    ? "font-LamaSans font-extrabold leading-[1.2] "
                    : "leading-none font-HandelGothicDBold"
                }`}
              >
                {t("titlePart1")}
                <br /> {t("titlePart2")}{" "}
                <span
                  className={`text-[#4A9DD6] italic ${
                    locale === "ar" ? "not-italic" : ""
                  }`}
                >
                  {t("titlePart3")}
                </span>
              </h1>
              <p
                className={`text-xs text-center sm:text-start sm:text-sm 2xl:text-base   opacity-80 leading-none ${
                  locale === "ar"
                    ? "font-LamaSans font-normal"
                    : "font-light font-Poppins"
                }`}
              >
                {t("desc")}
              </p>
            </div>

            <div className="grid grid-cols-2 910:grid-cols-4 gap-2 sm:gap-4 w-full">
              {sections.map((section, index) => {
                const isHovered = hoveredIndex !== null;
                const isHoveredCard = hoveredIndex === index;
                const isActiveCard = activeIndex === index;

                let opacityClass = "opacity-100";

                if (isLargeScreen) {
                  if (isHovered) {
                    opacityClass = isHoveredCard ? "opacity-100" : "opacity-50";
                  } else if (activeIndex !== null) {
                    opacityClass = isActiveCard ? "opacity-100" : "opacity-50";
                  }
                }
                return (
                  <button
                    key={index}
                    onMouseEnter={() => setHoveredIndex(index)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    onClick={() => setActiveIndex(index)}
                    className={`border p-4 sm:p-6 xl:p-0 xl:aspect-square h-auto bg-[#3F96CC]/20 border-[#3F96CC]/30 rounded-3xl sm:rounded-[35px] 3xl:rounded-[50px] flex flex-col gap-4 items-center justify-center cursor-pointer transition-opacity duration-300 w-full flex-1 ${opacityClass}`}
                  >
                    <Image
                      src={section.icon}
                      alt={`${section.title} Icon`}
                      className="h-12 sm:h-15 2xl:h-18 3xl:h-25 w-auto pointer-events-none"
                      width={500}
                      height={500}
                    />
                    <p
                      className={`text-xs sm:text-sm pointer-events-none ${
                        locale === "ar" ? "font-LamaSans" : ""
                      }`}
                    >
                      {section.title}
                    </p>
                  </button>
                );
              })}
            </div>
            <InfiniteMarquee partners={partners} />
          </div>

          {/* -------- Right side content -------- */}
          {isLargeScreen && (
            <div className="w-full hidden xl:flex flex-col items-start justify-center flex-1 relative overflow-hidden">
              <AnimatePresence mode="wait">
                {getCurrentIndex() === null && (
                  <motion.div
                    key="default"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full hidden xl:flex items-center justify-center text-2xl font-Poppins opacity-60"
                  >
                    <div className="relative w-5/6 rsotate-8 p-1">
                      {/* <span className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(transparent_15%,_#e6f9ff)] z-10" /> */}
                      <Image
                        src={assets.HeroImg_3}
                        alt="Default Icon"
                        className="h-full w-auto"
                      />
                    </div>
                  </motion.div>
                )}

                {getCurrentIndex() === 0 && (
                  <motion.div
                    key="about"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{
                      opacity: isLargeScreen && activeIndex === 0 ? 1 : 0.5,
                      y: 0,
                    }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="w-full hidden xl:flex items-start justify-center flex-col bg-white/10 border border-[#bed6e1]/40 rounded-[3.5rem]"
                  >
                    <div className="flex items-center justify-between w-full border-b border-[#bed6e1]/40 p-8">
                      <h2
                        className={`text-4xl 3xl:text-5xl  text-[#00496e] leading-none ${
                          locale === "ar"
                            ? "font-LamaSans font-bold"
                            : "font-HandelGothicDBold"
                        }`}
                      >
                        {t("aboutSection.title")}
                      </h2>
                      <button
                        className="flex items-center justify-center w-10 h-10 border border-[#00496e] rounded-full cursor-pointer"
                        onClick={() => setActiveIndex(null)}
                      >
                        <Image
                          src={assets.Close}
                          alt="About Us Icon"
                          className="h-6 w-6"
                          width={24}
                          height={24}
                        />
                      </button>
                    </div>

                    <div className="space-y-6 text-[#4D504E] text-lg font-Poppins p-8">
                      <div className="flex flex-col items-start gap-3">
                        <h3
                          className={`font-bold  text-[#4A9DD6]  ${
                            locale === "ar"
                              ? "font-LamaSans"
                              : "font-HandelGothicTL"
                          }`}
                        >
                          {t("aboutSection.header")}
                        </h3>
                        <p
                          className={`leading-[1.1] text-sm  ${
                            locale === "ar" ? "font-LamaSans" : ""
                          }`}
                        >
                          {t("aboutSection.descPart1")}
                          <br />
                          <br />
                          {t("aboutSection.descPart2")}
                        </p>
                      </div>

                      <div className="flex flex-col items-start gap-4 w-full">
                        <div className="flex flex-col items-start gap-4 rounded-3xl w-full flex-1 text-[#4D504E]">
                          <h3
                            className={`font-bold  text-[#4A9DD6]  ${
                              locale === "ar"
                                ? "font-LamaSans"
                                : "font-HandelGothicTL"
                            }`}
                          >
                            {t("aboutSection.ourVision")}
                          </h3>
                          <p
                            className={`leading-[1.1] text-sm  ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("aboutSection.dsecOurVision")}
                          </p>
                        </div>

                        <div className="flex flex-col items-start gap-4 rounded-3xl w-full flex-1 text-[#4D504E]">
                          <h3
                            className={`font-bold  text-[#4A9DD6]  ${
                              locale === "ar"
                                ? "font-LamaSans"
                                : "font-HandelGothicTL"
                            }`}
                          >
                            {" "}
                            {t("aboutSection.ourMission")}
                          </h3>
                          <p
                            className={`leading-[1.1] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {" "}
                            {t("aboutSection.descOurMission")}
                          </p>
                        </div>
                        <div className="flex flex-col items-start gap-4 rounded-3xl w-full">
                          <h3
                            className={`font-bold  text-[#4A9DD6]  ${
                              locale === "ar"
                                ? "font-LamaSans"
                                : "font-HandelGothicTL"
                            }`}
                          >
                            {" "}
                            {t("aboutSection.ourPromise")}
                          </h3>
                          <ul
                            className={`list-disc ml-6 space-y-2 leading-[1.1] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            <li>
                              <strong>
                                {" "}
                                {t("aboutSection.desc1Part1OurPromise")}
                              </strong>{" "}
                              {t("aboutSection.desc1Part2OurPromise")}
                            </li>
                            <li>
                              <strong>
                                {" "}
                                {t("aboutSection.desc2Part1OurPromise")}
                              </strong>{" "}
                              Equipping
                              {t("aboutSection.desc2Part2OurPromise")}
                            </li>
                            <li>
                              <strong>
                                {" "}
                                {t("aboutSection.desc3Part1OurPromise")}
                              </strong>{" "}
                              {t("aboutSection.desc3Part2OurPromise")}
                            </li>
                            <li>
                              <strong>
                                {" "}
                                {t("aboutSection.desc4Part1OurPromise")}
                              </strong>{" "}
                              {t("aboutSection.desc4Part2OurPromise")}
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {getCurrentIndex() === 1 && (
                  <motion.div
                    key="services"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{
                      opacity: isLargeScreen && activeIndex === 1 ? 1 : 0.5,
                      y: 0,
                    }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="w-full hidden xl:flex items-start justify-center flex-col bg-white/10 border border-[#bed6e1]/40 rounded-[3.5rem]"
                  >
                    <div className="flex items-center justify-between w-full border-b border-[#bed6e1]/40 p-8">
                      <h2
                        className={`text-4xl 3xl:text-5xl  text-[#00496e] leading-none ${
                          locale === "ar"
                            ? "font-LamaSans font-bold"
                            : "font-HandelGothicDBold"
                        }`}
                      >
                        {t("servicesSection.title")}
                      </h2>
                      <button
                        className="flex items-center justify-center w-10 h-10 border border-[#00496e] rounded-full cursor-pointer"
                        onClick={() => setActiveIndex(null)}
                      >
                        <Image
                          src={assets.Close}
                          alt="About Us Icon"
                          className="h-6 w-6"
                          width={24}
                          height={24}
                        />
                      </button>
                    </div>
                    <div className="p-8 grid grid-cols-2 w-full gap-4">
                      <div className=" bg-[#bed6e1]/20 p-4 flex flex-col items-start gap-4 rounded-3xl">
                        <h3
                          className={`font-bold text-[#4A9DD6] leading-none text-lg ${
                            locale === "ar"
                              ? "font-LamaSans"
                              : "font-HandelGothicTL"
                          }`}
                        >
                          {t("servicesSection.service1.title")}
                        </h3>
                        <div className="flex flex-col gap-2 items-start">
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("servicesSection.service1.desc1")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("servicesSection.service1.desc2")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("servicesSection.service1.desc3")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("servicesSection.service1.desc4")}
                          </p>
                        </div>
                      </div>
                      <div className=" bg-[#bed6e1]/20 p-4 flex flex-col items-start gap-4 rounded-3xl">
                        <h3
                          className={`font-bold text-[#4A9DD6] leading-none text-lg ${
                            locale === "ar"
                              ? "font-LamaSans"
                              : "font-HandelGothicTL"
                          }`}
                        >
                          {t("servicesSection.service2.title")}
                        </h3>
                        <div className="flex flex-col gap-2 items-start">
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("servicesSection.service2.desc1")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("servicesSection.service2.desc2")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("servicesSection.service2.desc3")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("servicesSection.service2.desc4")}
                          </p>
                        </div>
                      </div>
                      <div className=" bg-[#bed6e1]/20 p-4 flex flex-col items-start gap-4 rounded-3xl">
                        <h3
                          className={`font-bold text-[#4A9DD6] leading-none text-lg ${
                            locale === "ar"
                              ? "font-LamaSans"
                              : "font-HandelGothicTL"
                          }`}
                        >
                          {t("servicesSection.service3.title")}
                        </h3>
                        <div className="flex flex-col gap-2 items-start">
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("servicesSection.service3.desc1")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("servicesSection.service3.desc2")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("servicesSection.service3.desc3")}
                          </p>
                        </div>
                      </div>
                      <div className=" bg-[#bed6e1]/20 p-4 flex flex-col items-start gap-4 rounded-3xl">
                        <h3
                          className={`font-bold text-[#4A9DD6] leading-none text-lg ${
                            locale === "ar"
                              ? "font-LamaSans"
                              : "font-HandelGothicTL"
                          }`}
                        >
                          {t("servicesSection.service4.title")}
                        </h3>
                        <div className="flex flex-col gap-2 items-start">
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("servicesSection.service4.desc1")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("servicesSection.service4.desc2")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("servicesSection.service4.desc3")}
                          </p>
                        </div>
                      </div>
                      <div className=" bg-[#bed6e1]/20 p-4 flex flex-col items-start gap-4 rounded-3xl col-span-2">
                        <h3
                          className={`font-bold text-[#4A9DD6] leading-none text-lg ${
                            locale === "ar"
                              ? "font-LamaSans"
                              : "font-HandelGothicTL"
                          }`}
                        >
                          {t("servicesSection.service5.title")}
                        </h3>
                        <div className="flex flex-col gap-2 items-start">
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("servicesSection.service5.desc1")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("servicesSection.service5.desc2")}
                          </p>
                        </div>
                      </div>

                      <div className=" bg-[#bed6e1]/20 p-4 flex flex-col items-start gap-4 rounded-3xl col-span-2">
                        <h3
                          className={`font-bold text-[#4A9DD6] leading-none text-lg ${
                            locale === "ar"
                              ? "font-LamaSans"
                              : "font-HandelGothicTL"
                          }`}
                        >
                          {t("servicesSection.service6.title")}
                        </h3>
                      </div>
                    </div>
                  </motion.div>
                )}

                {getCurrentIndex() === 2 && (
                  <motion.div
                    key="portfolio"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{
                      opacity: isLargeScreen && activeIndex === 2 ? 1 : 0.5,
                      y: 0,
                    }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="w-full hidden xl:flex items-start justify-center flex-col bg-white/10 border border-[#bed6e1]/40 rounded-[3.5rem]"
                  >
                    <div className="flex items-center justify-between w-full border-b border-[#bed6e1]/40 p-8">
                      <h2
                        className={`text-4xl 3xl:text-5xl  text-[#00496e] leading-none ${
                          locale === "ar"
                            ? "font-LamaSans font-bold"
                            : "font-HandelGothicDBold"
                        }`}
                      >
                        {t("portfolioSection.title")}
                      </h2>
                      <button
                        className="flex items-center justify-center w-10 h-10 border border-[#00496e] rounded-full cursor-pointer"
                        onClick={() => setActiveIndex(null)}
                      >
                        <Image
                          src={assets.Close}
                          alt="About Us Icon"
                          className="h-6 w-6"
                          width={24}
                          height={24}
                        />
                      </button>
                    </div>
                    <div className="w-full flex flex-col items-start gap-6 p-8">
                      <div className="w-full flex flex-col items-start gap-4">
                        <h3
                          className={`font-bold text-[#4A9DD6] leading-none text-lg ${
                            locale === "ar"
                              ? "font-LamaSans"
                              : "font-HandelGothicTL"
                          }`}
                        >
                          {t("portfolioSection.section1.title")}
                        </h3>
                        <div className="flex flex-col gap-2 items-start">
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("portfolioSection.section1.desc1")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("portfolioSection.section1.desc2")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("portfolioSection.section1.desc3")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("portfolioSection.section1.desc4")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("portfolioSection.section1.desc5")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("portfolioSection.section1.desc6")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("portfolioSection.section1.desc7")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("portfolioSection.section1.desc8")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("portfolioSection.section1.desc9")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("portfolioSection.section1.desc10")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("portfolioSection.section1.desc11")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("portfolioSection.section1.desc12")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("portfolioSection.section1.desc13")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("portfolioSection.section1.desc14")}
                          </p>
                        </div>
                      </div>
                      <div className="w-full flex flex-col items-start gap-4">
                        <h3
                          className={`font-bold text-[#4A9DD6] leading-none text-lg ${
                            locale === "ar"
                              ? "font-LamaSans"
                              : "font-HandelGothicTL"
                          }`}
                        >
                          {t("portfolioSection.section2.title")}
                        </h3>
                        <div className="flex flex-col gap-2 items-start">
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("portfolioSection.section2.desc1")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("portfolioSection.section2.desc2")}
                          </p>
                          <p
                            className={`leading-none text-[#4D504E] text-sm ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            {t("portfolioSection.section2.desc3")}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {getCurrentIndex() === 3 && (
                  <motion.div
                    key="contact"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{
                      opacity: isLargeScreen && activeIndex === 3 ? 1 : 0.5,
                      y: 0,
                    }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="w-full hidden xl:flex items-start justify-center flex-col bg-white/10 border border-[#bed6e1]/40 rounded-[3.5rem]"
                  >
                    <div className="flex items-center justify-between w-full border-b border-[#bed6e1]/40 p-8">
                      <h2
                        className={`text-4xl 3xl:text-5xl  text-[#00496e] leading-none ${
                          locale === "ar"
                            ? "font-LamaSans font-bold"
                            : "font-HandelGothicDBold"
                        }`}
                      >
                        {t("contactSection.title")}
                      </h2>
                      <button
                        className="flex items-center justify-center w-10 h-10 border border-[#00496e] rounded-full cursor-pointer"
                        onClick={() => setActiveIndex(null)}
                      >
                        <Image
                          src={assets.Close}
                          alt="About Us Icon"
                          className="h-6 w-6"
                          width={24}
                          height={24}
                        />
                      </button>
                    </div>

                    <div className="flex flex-col items-start justify-center gap-8 text-[#4D504E] w-full">
                      <div className="flex flex-col gap-2 p-8 border-b border-[#bed6e1]/40 w-full">
                        <h3
                          className={`font-bold text-[#4A9DD6] leading-none text-lg ${
                            locale === "ar"
                              ? "font-LamaSans"
                              : "font-HandelGothicTL"
                          }`}
                        >
                          {t("contactSection.desc")}
                        </h3>
                        <div className="flex items-center justify-between w-full">
                          <Link
                            href="mailto:info@architechs.ca"
                            className="leading-none text-[#4D504E]"
                          >
                            {t("contactSection.mail")}
                          </Link>
                          <Link
                            href="mailto:info@architechs.ca"
                            className={`border border-[#4A9DD6] px-6 py-2 text-[#4A9DD6] font-bold rounded-full group ${
                              locale === "ar" ? "font-LamaSans" : ""
                            }`}
                          >
                            <BtnHoverAnimation text={t("contactSection.btn")} />
                          </Link>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 p-8 pt-0 w-full">
                        <div className="flex gap-4 w-full ">
                          <div className="flex flex-col gap-2 w-full flex-1">
                            <h3
                              className={`font-bold text-[#4A9DD6] leading-none mb-2 ${
                                locale === "ar"
                                  ? "font-LamaSans"
                                  : "font-HandelGothicTL"
                              }`}
                            >
                              {t("contactSection.canadaOffice")}
                            </h3>

                            <Link
                              href="https://maps.app.goo.gl/uHpbJhdmmWbGvzUbA"
                              className="w-full aspect-square rounded-3xl overflow-hidden flex items-center justify-center"
                            >
                              <Image
                                src={assets.MapCanada}
                                alt="Canada Office Map"
                                className="h-full w-full object-cover"
                              />
                            </Link>
                            <p
                              className={`text-sm text-[#4A9DD6] leading-none mt-2 ${
                                locale === "ar"
                                  ? "font-LamaSans"
                                  : "font-HandelGothicTL"
                              }`}
                            >
                              {t("contactSection.canadaAddressPart1")}
                              <br />
                              {t("contactSection.canadaAddressPart2")}
                            </p>
                          </div>
                          <div className="flex flex-col gap-2 w-full flex-1">
                            <h3
                              className={`font-bold text-[#4A9DD6] leading-none mb-2 ${
                                locale === "ar"
                                  ? "font-LamaSans"
                                  : "font-HandelGothicTL"
                              }`}
                            >
                              {t("contactSection.egyptOffice")}
                            </h3>
                            <Link
                              href="https://maps.app.goo.gl/8PPdH3wMHA8fbsjq7"
                              className="w-full aspect-square rounded-3xl overflow-hidden flex items-center justify-center"
                            >
                              <Image
                                src={assets.MapEgypt}
                                alt="Egypt Office Map"
                                className="h-full w-full object-cover"
                              />
                            </Link>
                            <p
                              className={`text-sm text-[#4A9DD6] leading-none mt-2 ${
                                locale === "ar"
                                  ? "font-LamaSans"
                                  : "font-HandelGothicTL"
                              }`}
                            >
                              {t("contactSection.egyptAddressPart1")}
                              <br />
                              {t("contactSection.egyptAddressPart2")}
                            </p>
                          </div>
                          <div className="flex flex-col gap-4 w-full flex-1">
                            <h3
                              className={`font-bold text-[#4A9DD6] leading-none ${
                                locale === "ar"
                                  ? "font-LamaSans"
                                  : "font-HandelGothicTL"
                              }`}
                            >
                              {t("contactSection.uaeOffice")}
                            </h3>
                            <div className="w-full aspect-square rounded-3xl overflow-hidden flex items-center justify-center relative">
                              <div className="absolute top-0 left-0 w-full h-full z-10 bg-white/20 backdrop-blur-xs flex items-center justify-center">
                                <p
                                  className={`text-[#4D504E] font-bold ${
                                    locale === "ar" ? "font-LamaSans" : ""
                                  }`}
                                >
                                  {t("contactSection.comingSoon")}
                                </p>
                              </div>

                              <Image
                                src={assets.MapComingSoon}
                                alt="Egypt Office Map"
                                className="h-full w-full object-cover"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
        <p
          className={`px-4 sm:px-8 text-xs md:text-sm font-light opacity-80 ${
            locale === "ar" ? "font-LamaSans" : "font-Poppins"
          }`}
        >
          {t("subTitle")}
        </p>
      </main>

      {/* Popups */}
      {!isLargeScreen && (
        <AnimatePresence mode="wait">
          {activeIndex === 0 && (
            <motion.div
              key="about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full flex items-center justify-center bg-[#bed6e1]/10 h-dvh fixed top-0 z-50 backdrop-blur-sm p-4 sm:p-8"
            >
              <motion.div
                key="about"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="w-full flex items-start justify-start flex-col bg-[#e8f9ff] border border-[#bed6e1]/40 rounded-3xl md:rounded-[3.5rem] overflow-y-auto max-h-full"
              >
                <div className="flex items-center justify-between w-full border-b border-[#bed6e1]/40 p-4 sm:p-8">
                  <h2
                    className={`text-2xl sm:text-3xl md:text-4xl 3xl:text-5xl text-[#00496e] leading-none  ${
                      locale === "ar"
                        ? "font-LamaSans font-bold"
                        : "font-HandelGothicDBold"
                    }`}
                  >
                    {t("aboutSection.title")}
                  </h2>
                  <button
                    className="flex items-center justify-center w-10 h-10 border border-[#00496e] rounded-full cursor-pointer"
                    onClick={() => setActiveIndex(null)}
                  >
                    <Image
                      src={assets.Close}
                      alt="About Us Icon"
                      className="h-6 w-6"
                      width={24}
                      height={24}
                    />
                  </button>
                </div>

                <div className="space-y-6 text-[#4D504E] font-Poppins p-4 sm:p-8">
                  <div className="flex flex-col items-start gap-3">
                    <h3
                      className={`font-bold font-HandelGothicTL md:text-lg text-[#4A9DD6] ${
                        locale === "ar" ? "font-LamaSans" : ""
                      }`}
                    >
                      {t("aboutSection.header")}
                    </h3>
                    <p
                      className={`text-xs md:text-sm leading-none text-[#4D504E] ${
                        locale === "ar" ? "font-LamaSans" : ""
                      }`}
                    >
                      {t("aboutSection.descPart1")}
                      <br />
                      <br />
                      {t("aboutSection.descPart2")}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-4 w-full">
                    <div className="flex flex-col items-start gap-4 rounded-3xl w-full flex-1 text-[#4D504E]">
                      <h3
                        className={`font-bold font-HandelGothicTL md:text-lg text-[#4A9DD6] ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("aboutSection.ourVision")}
                      </h3>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("aboutSection.dsecOurVision")}
                      </p>
                    </div>

                    <div className="flex flex-col items-start gap-4 rounded-3xl w-full flex-1 text-[#4D504E]">
                      <h3
                        className={`font-bold font-HandelGothicTL md:text-lg text-[#4A9DD6] ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("aboutSection.ourMission")}
                      </h3>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("aboutSection.descOurMission")}
                      </p>
                    </div>
                    <div className="flex flex-col items-start gap-4 rounded-3xl w-full">
                      <h3
                        className={`font-bold font-HandelGothicTL md:text-lg text-[#4A9DD6] ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("aboutSection.ourPromise")}
                      </h3>
                      <ul
                        className={`list-disc ml-6 space-y-2 text-xs md:text-sm leading-none text-[#4D504E] ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        <li>
                          <strong>
                            {" "}
                            {t("aboutSection.desc1Part1OurPromise")}
                          </strong>{" "}
                          {t("aboutSection.desc1Part2OurPromise")}
                        </li>
                        <li>
                          <strong>
                            {" "}
                            {t("aboutSection.desc2Part1OurPromise")}
                          </strong>{" "}
                          Equipping
                          {t("aboutSection.desc2Part2OurPromise")}
                        </li>
                        <li>
                          <strong>
                            {" "}
                            {t("aboutSection.desc3Part1OurPromise")}
                          </strong>{" "}
                          {t("aboutSection.desc3Part2OurPromise")}
                        </li>
                        <li>
                          <strong>
                            {" "}
                            {t("aboutSection.desc4Part1OurPromise")}
                          </strong>{" "}
                          {t("aboutSection.desc4Part2OurPromise")}
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}

          {activeIndex === 1 && (
            <motion.div
              key="about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full flex items-center justify-center bg-[#bed6e1]/10 h-dvh fixed top-0 z-50 backdrop-blur-sm p-4 sm:p-8"
            >
              <motion.div
                key="services"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="w-full flex items-start justify-start flex-col bg-[#e8f9ff] border border-[#bed6e1]/40 rounded-3xl md:rounded-[3.5rem] overflow-y-auto max-h-full"
              >
                <div className="flex items-center justify-between w-full border-b border-[#bed6e1]/40 p-4 sm:p-8">
                  <h2
                    className={`text-2xl sm:text-3xl md:text-4xl 3xl:text-5xl text-[#00496e] leading-none  ${
                      locale === "ar"
                        ? "font-LamaSans font-bold"
                        : "font-HandelGothicDBold"
                    }`}
                  >
                    {t("servicesSection.title")}
                  </h2>
                  <button
                    className="flex items-center justify-center w-10 h-10 border border-[#00496e] rounded-full cursor-pointer"
                    onClick={() => setActiveIndex(null)}
                  >
                    <Image
                      src={assets.Close}
                      alt="About Us Icon"
                      className="h-6 w-6"
                      width={24}
                      height={24}
                    />
                  </button>
                </div>
                <div className="p-4 sm:p-8 grid grid-cols-1 910:grid-cols-2 w-full gap-4">
                  <div className=" bg-[#bed6e1]/20   p-4 flex flex-col items-start gap-4 rounded-3xl">
                    <h3
                      className={`font-bold md:text-lg text-[#4A9DD6] leading-none  ${
                        locale === "ar"
                          ? "font-LamaSans"
                          : "font-HandelGothicTL"
                      }`}
                    >
                      {t("servicesSection.service1.title")}
                    </h3>
                    <div className="flex flex-col gap-2 items-start">
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("servicesSection.service1.desc1")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("servicesSection.service1.desc2")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("servicesSection.service1.desc3")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("servicesSection.service1.desc4")}
                      </p>
                    </div>
                  </div>
                  <div className=" bg-[#bed6e1]/20   p-4 flex flex-col items-start gap-4 rounded-3xl">
                    <h3
                      className={`font-bold md:text-lg text-[#4A9DD6] leading-none  ${
                        locale === "ar"
                          ? "font-LamaSans"
                          : "font-HandelGothicTL"
                      }`}
                    >
                      {t("servicesSection.service2.title")}
                    </h3>
                    <div className="flex flex-col gap-2 items-start">
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("servicesSection.service2.desc1")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("servicesSection.service2.desc2")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("servicesSection.service2.desc3")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("servicesSection.service2.desc4")}
                      </p>
                    </div>
                  </div>
                  <div className=" bg-[#bed6e1]/20   p-4 flex flex-col items-start gap-4 rounded-3xl">
                    <h3
                      className={`font-bold md:text-lg text-[#4A9DD6] leading-none  ${
                        locale === "ar"
                          ? "font-LamaSans"
                          : "font-HandelGothicTL"
                      }`}
                    >
                      {t("servicesSection.service3.title")}
                    </h3>
                    <div className="flex flex-col gap-2 items-start">
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("servicesSection.service3.desc1")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("servicesSection.service3.desc2")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("servicesSection.service3.desc3")}
                      </p>
                    </div>
                  </div>
                  <div className=" bg-[#bed6e1]/20   p-4 flex flex-col items-start gap-4 rounded-3xl">
                    <h3
                      className={`font-bold md:text-lg text-[#4A9DD6] leading-none  ${
                        locale === "ar"
                          ? "font-LamaSans"
                          : "font-HandelGothicTL"
                      }`}
                    >
                      {t("servicesSection.service4.title")}
                    </h3>
                    <div className="flex flex-col gap-2 items-start">
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("servicesSection.service4.desc1")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("servicesSection.service4.desc2")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("servicesSection.service4.desc3")}
                      </p>
                    </div>
                  </div>
                  <div className=" bg-[#bed6e1]/20   p-4 flex flex-col items-start gap-4 rounded-3xl 910:col-span-2">
                    <h3
                      className={`font-bold md:text-lg text-[#4A9DD6] leading-none  ${
                        locale === "ar"
                          ? "font-LamaSans"
                          : "font-HandelGothicTL"
                      }`}
                    >
                      {t("servicesSection.service5.title")}
                    </h3>
                    <div className="flex flex-col gap-2 items-start">
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("servicesSection.service5.desc1")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("servicesSection.service5.desc2")}
                      </p>
                    </div>
                  </div>

                  <div className=" bg-[#bed6e1]/20   p-4 flex flex-col items-start gap-4 rounded-3xl 910:col-span-2">
                    <h3
                      className={`font-bold md:text-lg text-[#4A9DD6] leading-none  ${
                        locale === "ar"
                          ? "font-LamaSans"
                          : "font-HandelGothicTL"
                      }`}
                    >
                      {t("servicesSection.service6.title")}
                    </h3>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}

          {activeIndex === 2 && (
            <motion.div
              key="about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full flex items-center justify-center bg-[#bed6e1]/10 h-dvh fixed top-0 z-50 backdrop-blur-sm p-4 sm:p-8"
            >
              <motion.div
                key="portfolio"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="w-full flex items-start justify-start flex-col bg-[#e8f9ff] border border-[#bed6e1]/40 rounded-3xl md:rounded-[3.5rem] overflow-y-auto max-h-full"
              >
                <div className="flex items-center justify-between w-full border-b border-[#bed6e1]/40 p-4 sm:p-8">
                  <h2
                    className={`text-2xl sm:text-3xl md:text-4xl 3xl:text-5xl text-[#00496e] leading-none  ${
                      locale === "ar"
                        ? "font-LamaSans font-bold"
                        : "font-HandelGothicDBold"
                    }`}
                  >
                    {t("portfolioSection.title")}
                  </h2>
                  <button
                    className="flex items-center justify-center w-10 h-10 border border-[#00496e] rounded-full cursor-pointer"
                    onClick={() => setActiveIndex(null)}
                  >
                    <Image
                      src={assets.Close}
                      alt="About Us Icon"
                      className="h-6 w-6"
                      width={24}
                      height={24}
                    />
                  </button>
                </div>
                <div className="w-full flex flex-col items-start gap-6 p-4 sm:p-8">
                  <div className="w-full flex flex-col items-start gap-4">
                    <h3
                      className={`font-bold md:text-lg text-[#4A9DD6] leading-none  ${
                        locale === "ar"
                          ? "font-LamaSans"
                          : "font-HandelGothicTL"
                      }`}
                    >
                      {t("portfolioSection.section1.title")}
                    </h3>
                    <div className="flex flex-col gap-2 items-start">
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("portfolioSection.section1.desc1")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("portfolioSection.section1.desc2")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("portfolioSection.section1.desc3")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("portfolioSection.section1.desc4")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("portfolioSection.section1.desc5")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("portfolioSection.section1.desc6")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("portfolioSection.section1.desc7")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("portfolioSection.section1.desc8")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("portfolioSection.section1.desc9")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("portfolioSection.section1.desc10")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("portfolioSection.section1.desc11")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("portfolioSection.section1.desc12")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("portfolioSection.section1.desc13")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("portfolioSection.section1.desc14")}
                      </p>
                    </div>
                  </div>
                  <div className="w-full flex flex-col items-start gap-4">
                    <h3
                      className={`font-bold md:text-lg text-[#4A9DD6] leading-none  ${
                        locale === "ar"
                          ? "font-LamaSans"
                          : "font-HandelGothicTL"
                      }`}
                    >
                      {" "}
                      {t("portfolioSection.section2.title")}
                    </h3>
                    <div className="flex flex-col gap-2 items-start">
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("portfolioSection.section2.desc1")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("portfolioSection.section2.desc2")}
                      </p>
                      <p
                        className={`text-xs md:text-sm leading-none text-[#4D504E]  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        {t("portfolioSection.section2.desc3")}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}

          {activeIndex === 3 && (
            <motion.div
              key="about"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full flex items-center justify-center bg-[#bed6e1]/10 h-dvh fixed top-0 z-50 backdrop-blur-sm p-4 sm:p-8"
            >
              <motion.div
                key="contact"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="w-full flex items-start justify-start flex-col bg-[#e8f9ff] border border-[#bed6e1]/40 rounded-3xl md:rounded-[3.5rem] overflow-y-auto max-h-full"
              >
                <div className="flex items-center justify-between w-full border-b border-[#bed6e1]/40 p-4 sm:p-8">
                  <h2
                    className={`text-2xl sm:text-3xl md:text-4xl 3xl:text-5xl text-[#00496e] leading-none  ${
                      locale === "ar"
                        ? "font-LamaSans font-bold"
                        : "font-HandelGothicDBold"
                    }`}
                  >
                    {t("contactSection.title")}
                  </h2>
                  <button
                    className="flex items-center justify-center w-10 h-10 border border-[#00496e] rounded-full cursor-pointer"
                    onClick={() => setActiveIndex(null)}
                  >
                    <Image
                      src={assets.Close}
                      alt="About Us Icon"
                      className="h-6 w-6"
                      width={24}
                      height={24}
                    />
                  </button>
                </div>

                <div className="flex flex-col items-start justify-center gap-8 text-[#4D504E] w-full">
                  <div className="flex flex-col gap-2 p-4 sm:p-8 border-b border-[#bed6e1]/40 w-full">
                    <h3
                      className={`font-bold text-[#4A9DD6] leading-none text-lg ${
                        locale === "ar"
                          ? "font-LamaSans"
                          : "font-HandelGothicTL"
                      }`}
                    >
                      {t("contactSection.desc")}
                    </h3>
                    <div className="flex flex-col sm:flex-row items-start gap-5 sm:items-center justify-between w-full">
                      <Link
                        href="mailto:info@architechs.ca"
                        className="leading-none text-[#4D504E]"
                      >
                        {t("contactSection.mail")}
                      </Link>
                      <Link
                        href="mailto:info@architechs.ca"
                        className={`border border-[#4A9DD6] px-6 py-2 text-[#4A9DD6] font-bold rounded-full group sm:w-auto w-full flex items-center justify-center  ${
                          locale === "ar" ? "font-LamaSans" : ""
                        }`}
                      >
                        <BtnHoverAnimation text={t("contactSection.btn")} />
                      </Link>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 p-4 sm:p-8 pt-0 w-full">
                    <div className="910:flex gap-4 w-full grid grid-cols-1 sm:grid-cols-2">
                      <div className="flex flex-col gap-4 w-full flex-1">
                        <h3
                          className={`font-bold text-sm md:text-base text-[#4A9DD6] leading-none  ${
                            locale === "ar"
                              ? "font-LamaSans"
                              : "font-HandelGothicTL"
                          }`}
                        >
                          {t("contactSection.canadaOffice")}
                        </h3>
                        <Link
                          href="https://maps.app.goo.gl/uHpbJhdmmWbGvzUbA"
                          className="w-full aspect-square rounded-lg md:rounded-3xl overflow-hidden flex items-center justify-center"
                        >
                          <Image
                            src={assets.MapCanada}
                            alt="Egypt Office Map"
                            className="h-full w-full object-cover"
                          />
                        </Link>
                      </div>
                      <div className="flex flex-col gap-4 w-full flex-1">
                        <h3
                          className={`font-bold text-sm md:text-base text-[#4A9DD6] leading-none  ${
                            locale === "ar"
                              ? "font-LamaSans"
                              : "font-HandelGothicTL"
                          }`}
                        >
                          {t("contactSection.egyptOffice")}
                        </h3>
                        <Link
                          href="https://maps.app.goo.gl/8PPdH3wMHA8fbsjq7"
                          className="w-full aspect-square rounded-lg md:rounded-3xl overflow-hidden flex items-center justify-center"
                        >
                          <Image
                            src={assets.MapEgypt}
                            alt="Egypt Office Map"
                            className="h-full w-full object-cover"
                          />
                        </Link>
                      </div>
                      <div className="flex flex-col gap-4 w-full flex-1">
                        <h3
                          className={`font-bold text-sm md:text-base text-[#4A9DD6] leading-none  ${
                            locale === "ar"
                              ? "font-LamaSans"
                              : "font-HandelGothicTL"
                          }`}
                        >
                          {t("contactSection.uaeOffice")}
                        </h3>
                        <div className="w-full aspect-square rounded-lg md:rounded-3xl overflow-hidden flex items-center justify-center relative">
                          <div className="absolute top-0 left-0 w-full h-full z-10 bg-white/20 backdrop-blur-xs flex items-center justify-center">
                            <p
                              className={`text-[#4D504E] font-bold ${
                                locale === "ar" ? "font-LamaSans" : ""
                              }`}
                            >
                              {t("contactSection.comingSoon")}
                            </p>
                          </div>

                          <Image
                            src={assets.MapComingSoon}
                            alt="Egypt Office Map"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </>
  );
}
