"use client";
import Image from "next/image";
import NavBar from "../../components/NavBar";
import assets from "../../../public/assets/assets";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import InfiniteMarquee from "../../components/InfiniteMarquee";
import { Link } from "../../i18n/navigation";
import BtnHoverAnimation from "../../components/BtnHoverAnimation";

export default function Home() {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [activeIndex, setActiveIndex] = useState(null);

  const sections = [
    { title: "About Us", icon: assets.AboutIcon },
    { title: "Services", icon: assets.ServicesIcon },
    { title: "Portfolio", icon: assets.PortfolioIcon },
    { title: "Contact", icon: assets.ContactIcon },
  ];

  const partners = [
    { logo: assets.Instagram },
    { logo: assets.Facebook },
    { logo: assets.Instagram },
    { logo: assets.Facebook },
    { logo: assets.Instagram },
    { logo: assets.Facebook },
    { logo: assets.Instagram },
    { logo: assets.Facebook },
    { logo: assets.Instagram },
    { logo: assets.Facebook },
    { logo: assets.Instagram },
    { logo: assets.Facebook },
    { logo: assets.Instagram },
    { logo: assets.Facebook },
    { logo: assets.Instagram },
    { logo: assets.Facebook },
  ];

  const getCurrentIndex = () => {
    return hoveredIndex !== null ? hoveredIndex : activeIndex;
  };

  const currentIndex = hoveredIndex !== null ? hoveredIndex : activeIndex;

  return (
    <>
      <main className="flex flex-col items-start w-full h-dvh justify-between pb-10 relative">
        <NavBar
          hoveredIndex={hoveredIndex}
          setHoveredIndex={setHoveredIndex}
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
        />

        <div className="max-w-[2000px] w-full mx-auto h-full">
          <div className="flex items-center justify-between w-full h-full gap-20">
            {/* -------- Left side -------- */}
            <div className="flex items-start flex-col justify-between h-full relative w-full flex-1">
              <span />
              <div className="flex flex-col items-start justify-center gap-20">
                <div className="flex flex-col items-start justify-center gap-4">
                  <h1 className="text-7xl font-HandelGothicDBold text-[#4D504E]">
                    From Vision to
                    <br /> Scalable{" "}
                    <span className="text-[#4A9DD6] italic">
                      Tech Solutions
                    </span>
                  </h1>
                  <p className="font-light font-Poppins opacity-80">
                    We deliver smart solutions that support your business growth
                    with stability and professionalism.
                  </p>
                </div>

                <div className="flex items-center justify-center gap-4 w-full">
                  {sections.map((section, index) => (
                    <button
                      key={index}
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      onClick={() => setActiveIndex(index)}
                      className={`border aspect-square h-auto bg-[#3F96CC]/20 border-[#3F96CC]/30 rounded-[50px] flex flex-col gap-4 items-center justify-center cursor-pointer transition-opacity duration-300 w-full flex-1 ${
                        currentIndex !== null
                          ? currentIndex === index
                            ? "opacity-100"
                            : "opacity-50"
                          : "opacity-100"
                      }`}
                    >
                      <Image
                        src={section.icon}
                        alt={`${section.title} Icon`}
                        className="h-25 w-auto"
                        width={500}
                        height={500}
                      />
                      <p className="text-sm">{section.title}</p>
                    </button>
                  ))}
                </div>
                <InfiniteMarquee partners={partners} />
              </div>

              <p className="text-sm font-light font-Poppins opacity-80">
                Helping you is our favorite part of loving tech.
              </p>
            </div>

            {/* -------- Right side content -------- */}
            <div className="w-full h-full flex flex-col items-center justify-center flex-1 relative overflow-hidden">
              <AnimatePresence mode="wait">
                {getCurrentIndex() === null && (
                  <motion.div
                    key="default"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full flex flex-col items-center justify-center text-2xl font-Poppins opacity-60"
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
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="w-full flex items-start justify-center flex-col bg-white/10 border border-[#bed6e1]/40 rounded-[3.5rem]"
                  >
                    <div className="flex items-center justify-between w-full border-b border-[#bed6e1]/40 p-8">
                      <h2 className="text-5xl font-HandelGothicDBold text-[#00496e] leading-none">
                        About Us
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
                        <h3 className="font-bold font-HandelGothicTL text-[#4A9DD6]">
                          Architecting Digital Intelligence Since 2014
                        </h3>
                        <p className="leading-[1.1] text-sm">
                          Founded in 2014 in Canada, archITechs delivers
                          high-impact IT services and SaaS solutions. We
                          specialize in custom applications, automation, and
                          government/enterprise technologies.
                          <br />
                          <br />
                          Headquarters in Canada, Branch in Egypt; our footprint
                          spans Canada, Egypt, Lebanon, Iraq, KSA, Bangladesh,
                          and more.
                        </p>
                      </div>

                      <div className="flex flex-col items-start gap-4 w-full">
                        <div className="flex flex-col items-start gap-4 rounded-3xl w-full flex-1 text-[#4D504E]">
                          <h3 className="font-bold font-HandelGothicTL text-[#4A9DD6]">
                            Our Vision:
                          </h3>
                          <p className="leading-[1.1] text-sm">
                            To architect intelligent solutions that simplify the
                            complex. We envision a future where technology
                            seamlessly integrates into every aspect of business,
                            fostering efficiency, creativity, and sustainable
                            growth.
                          </p>
                        </div>

                        <div className="flex flex-col items-start gap-4 rounded-3xl w-full flex-1 text-[#4D504E]">
                          <h3 className="font-bold font-HandelGothicTL text-[#4A9DD6]">
                            Our Mission:
                          </h3>
                          <p className="leading-[1.1] text-sm">
                            Deliver high-impact digital tools through
                            innovation, trust, and global agility.
                          </p>
                        </div>
                        <div className="flex flex-col items-start gap-4 rounded-3xl w-full">
                          <h3 className="font-bold font-HandelGothicTL text-[#4A9DD6]">
                            Our Promise:
                          </h3>
                          <ul className="list-disc ml-6 space-y-2 leading-[1.1] text-sm">
                            <li>
                              <strong> Innovating -</strong> Continuously
                              exploring and adopting the latest technologies to
                              provide forward-thinking solutions.
                            </li>
                            <li>
                              <strong> Empowering -</strong> Equipping
                              businesses with the tools and knowledge they need
                              to thrive in the digital age.
                            </li>
                            <li>
                              <strong> Delivering Excellence -</strong>{" "}
                              Upholding the highest standards of quality,
                              professionalism, and client satisfaction in every
                              project.
                            </li>
                            <li>
                              <strong> Building Partnerships -</strong>{" "}
                              Cultivating strong, collaborative relationships
                              based on mutual respect and shared goals.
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
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="w-full flex items-start justify-center flex-col bg-white/10 border border-[#bed6e1]/40 rounded-[3.5rem]"
                  >
                    <div className="flex items-center justify-between w-full border-b border-[#bed6e1]/40 p-8">
                      <h2 className="text-5xl font-HandelGothicDBold text-[#00496e] leading-none">
                        Our Services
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
                      <div className=" bg-white/50 p-4 flex flex-col items-start gap-4 rounded-3xl">
                        <h3 className="font-bold font-HandelGothicTL text-[#4A9DD6] leading-none text-lg">
                          Web Development
                        </h3>
                        <div className="flex flex-col gap-2 items-start">
                          <p className="leading-none text-[#4D504E] text-sm">
                            - Custom Website Design & Development
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - E-commerce Solutions
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - CMS Development (WordPress, Joomla, etc.)
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - Website Maintenance & Support
                          </p>
                        </div>
                      </div>
                      <div className=" bg-white/50 p-4 flex flex-col items-start gap-4 rounded-3xl">
                        <h3 className="font-bold font-HandelGothicTL text-[#4A9DD6] leading-none text-lg">
                          IT Consulting & Business Solutions
                        </h3>
                        <div className="flex flex-col gap-2 items-start">
                          <p className="leading-none text-[#4D504E] text-sm">
                            - IT Strategy & Digital Transformation Consulting
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - Business Process Automation
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - Data Analytics & Business Intelligence
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - IT Project Management
                          </p>
                        </div>
                      </div>
                      <div className=" bg-white/50 p-4 flex flex-col items-start gap-4 rounded-3xl">
                        <h3 className="font-bold font-HandelGothicTL text-[#4A9DD6] leading-none text-lg">
                          Mobile App Development
                        </h3>
                        <div className="flex flex-col gap-2 items-start">
                          <p className="leading-none text-[#4D504E] text-sm">
                            - Native iOS & Android Apps
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - Cross-platform Apps
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - Progressive Web Apps (PWA)
                          </p>
                        </div>
                      </div>
                      <div className=" bg-white/50 p-4 flex flex-col items-start gap-4 rounded-3xl">
                        <h3 className="font-bold font-HandelGothicTL text-[#4A9DD6] leading-none text-lg">
                          Custom Tools & Software Development
                        </h3>
                        <div className="flex flex-col gap-2 items-start">
                          <p className="leading-none text-[#4D504E] text-sm">
                            - Custom API Development
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - Workflow Automation Tools
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - Productivity & Collaboration Platforms
                          </p>
                        </div>
                      </div>
                      <div className=" bg-white/50 p-4 flex flex-col items-start gap-4 rounded-3xl col-span-2">
                        <h3 className="font-bold font-HandelGothicTL text-[#4A9DD6] leading-none text-lg">
                          Cloud Solutions
                        </h3>
                        <div className="flex flex-col gap-2 items-start">
                          <p className="leading-none text-[#4D504E] text-sm">
                            - Cloud Infrastructure Setup (AWS, Azure, Google
                            Cloud)
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - SaaS Application Development
                          </p>
                        </div>
                      </div>

                      <div className=" bg-white/50 p-4 flex flex-col items-start gap-4 rounded-3xl col-span-2">
                        <h3 className="font-bold font-HandelGothicTL text-[#4A9DD6] leading-none text-lg">
                          Enterprise / Government Digital Services
                        </h3>
                      </div>
                    </div>
                  </motion.div>
                )}

                {getCurrentIndex() === 2 && (
                  <motion.div
                    key="portfolio"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="w-full flex items-start justify-center flex-col bg-white/10 border border-[#bed6e1]/40 rounded-[3.5rem]"
                  >
                    <div className="flex items-center justify-between w-full border-b border-[#bed6e1]/40 p-8">
                      <h2 className="text-5xl font-HandelGothicDBold text-[#00496e] leading-none">
                        Our Portfolio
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
                    <div className="w-full flex flex-col items-start gap-4 p-8">
                      <div className="bg-white/50 w-full p-4 rounded-3xl flex flex-col items-start gap-4">
                        <h3 className="font-bold font-HandelGothicTL text-[#4A9DD6] leading-none text-lg">
                          Flagship Projects
                        </h3>
                        <div className="flex flex-col gap-2 items-start">
                          <p className="leading-none text-[#4D504E] text-sm">
                            - SOBEYS Unified Communication Hosted Services
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - TELUS Data Center LAN Consolidation
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - TELUS Data Center Decommissioning
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - Government of Alberta Unified Communications
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - Private Banks to IRAQ Central Central Bank
                            Interconnectivity
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - Data Center Relocation / Finning Canada
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - TRUMP Tower Unified Collaboration Design &
                            Implementation
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - TELUS Data Center Security Consolidation
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - Voice/Data Network Refresh / Fraser Institute
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - Jeddah International Airport Data Centers
                            Expansion (from 6 to 30 Million passengers)
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - Ministry of Finance Lebanon Data Center Resiliency
                            and Disaster Recovery
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - Ministry of Finance Lebanon E-Payment System
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - Jeddah KAP Sea-Port IT and business automation
                            establishment (20 Million containers capacity)
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - Ministry Of Finance Bangladesh 10 Year
                            Digitalization Roadmap
                          </p>
                          {/* <p className="leading-none text-[#4D504E] text-sm"></p> */}
                        </div>
                      </div>
                      <div className="bg-white/50 w-full p-4 rounded-3xl flex flex-col items-start gap-4">
                        <h3 className="font-bold font-HandelGothicTL text-[#4A9DD6] leading-none text-lg">
                          SaaS Products
                        </h3>
                        <div className="flex flex-col gap-2 items-start">
                          <p className="leading-none text-[#4D504E] text-sm">
                            - RegVolt: Compliance and Regulation Monitoring
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - Aqar360: All-in-one Real Estate Marketplace
                          </p>
                          <p className="leading-none text-[#4D504E] text-sm">
                            - Intelagent (In progress): Real Estate CRM for
                            Investment Agencies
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
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="w-full flex items-start justify-center flex-col bg-white/10 border border-[#bed6e1]/40 rounded-[3.5rem]"
                  >
                    <div className="flex items-center justify-between w-full border-b border-[#bed6e1]/40 p-8">
                      <h2 className="text-5xl font-HandelGothicDBold text-[#00496e] leading-none">
                        Contact Us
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
                        <h3 className="font-bold font-HandelGothicTL text-[#4A9DD6] leading-none text-lg">
                          Let&apos;s make something great together.
                        </h3>
                        <div className="flex items-center justify-between w-full">
                          <Link
                            href="mailto:info@architechs.ca"
                            className="leading-none text-[#4D504E]"
                          >
                            info@architechs.ca
                          </Link>
                          <Link
                            href="mailto:info@architechs.ca"
                            className="border border-[#4A9DD6] px-6 py-2 text-[#4A9DD6] font-bold rounded-full group"
                          >
                            <BtnHoverAnimation text={"Let's Talk"} />
                          </Link>
                        </div>
                      </div>
                      <div className="flex flex-col gap-2 p-8 pt-0 w-full">
                        <div className="flex gap-4 w-full ">
                          <div className="flex flex-col gap-4 w-full flex-1">
                            <h3 className="font-bold font-HandelGothicTL text-[#4A9DD6] leading-none">
                              Canada Office:
                            </h3>
                            <Link
                              href="https://maps.app.goo.gl/uHpbJhdmmWbGvzUbA"
                              className="h-80 rounded-3xl overflow-hidden flex items-center justify-center"
                            >
                              <Image
                                src={assets.MapCanada}
                                alt="Egypt Office Map"
                                className="h-full w-full object-cover"
                              />
                            </Link>
                          </div>
                          <div className="flex flex-col gap-4 w-full flex-1">
                            <h3 className="font-bold font-HandelGothicTL text-[#4A9DD6] leading-none">
                              Egypt Office:
                            </h3>
                            <Link
                              href="https://maps.app.goo.gl/8PPdH3wMHA8fbsjq7"
                              className="h-80 rounded-3xl overflow-hidden flex items-center justify-center"
                            >
                              <Image
                                src={assets.MapEgypt}
                                alt="Egypt Office Map"
                                className="h-full w-full object-cover"
                              />
                            </Link>
                          </div>
                          <div className="flex flex-col gap-4 w-full flex-1">
                            <h3 className="font-bold font-HandelGothicTL text-[#4A9DD6] leading-none">
                              UAE Office:
                            </h3>
                            <div className="h-80 rounded-3xl overflow-hidden flex items-center justify-center relative">
                              <div className="absolute top-0 left-0 w-full h-full z-10 bg-white/20 backdrop-blur-xs flex items-center justify-center">
                                <p>COMING SOON</p>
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
          </div>
        </div>
      </main>
    </>
  );
}
