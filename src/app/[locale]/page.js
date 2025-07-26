"use client";
import Image from "next/image";
import NavBar from "../../components/NavBar";
import assets from "../../../public/assets/assets";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import InfiniteMarquee from "../../components/InfiniteMarquee";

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
            <div className="flex items-start flex-col justify-between h-full relative">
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

                <div className="flex items-center justify-center gap-4">
                  {sections.map((section, index) => (
                    <button
                      key={index}
                      onMouseEnter={() => setHoveredIndex(index)}
                      onMouseLeave={() => setHoveredIndex(null)}
                      onClick={() => setActiveIndex(index)}
                      className={`border aspect-square w-[220px] h-auto bg-[#3F96CC]/20 border-[#3F96CC]/30 rounded-[50px] flex flex-col gap-4 items-center justify-center cursor-pointer transition-opacity duration-300 ${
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
                    className="w-full h-full flex gap-25 flex-col items-center justify-center text-2xl font-Poppins opacity-60"
                  >
                    <Image
                      src={assets.Testtt}
                      alt="Default Icon"
                      className="w-[calc(100%-300px)] h-auto -rotate-12"
                    />
                    <InfiniteMarquee partners={partners} />
                  </motion.div>
                )}

                {getCurrentIndex() === 0 && (
                  <motion.div
                    key="about"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="w-full flex items-start justify-center flex-col bg-[#3F96CC]/20 border border-[#00496e]/40 rounded-[3.5rem]"
                  >
                    <div className="flex items-center justify-between w-full border-b border-[#00496e]/40 p-8">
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

                    <div className="space-y-6 text-gray-800 text-lg font-Poppins p-8">
                      <div className="flex flex-col items-start gap-3">
                        <h3 className="font-bold font-HandelGothicTL text-[#00496e]">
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
                        <div className="flex flex-col items-start gap-4 bg-white/50 p-4 rounded-3xl w-full flex-1">
                          <h3 className="font-bold font-HandelGothicTL text-[#00496e]">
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

                        <div className="flex flex-col items-start gap-4 bg-white/50 p-4 rounded-3xl w-full flex-1">
                          <h3 className="font-bold font-HandelGothicTL text-[#00496e]">
                            Our Mission:
                          </h3>
                          <p className="leading-[1.1] text-sm">
                            Deliver high-impact digital tools through
                            innovation, trust, and global agility.
                          </p>
                        </div>
                        <div className="flex flex-col items-start gap-4 bg-white/50 p-4 rounded-3xl w-full">
                          <h3 className="font-bold font-HandelGothicTL text-[#00496e]">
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
                    className="w-full h-full bg-[#fff8e1] p-10"
                  >
                    <h2 className="text-4xl font-bold text-[#f9a825] mb-4">
                      Our Services
                    </h2>
                    <ul className="list-disc ml-5 text-gray-800 text-lg space-y-2">
                      <li>Web Development</li>
                      <li>Mobile Apps</li>
                      <li>Cloud Solutions</li>
                      <li>Technical Consulting</li>
                    </ul>
                  </motion.div>
                )}

                {getCurrentIndex() === 2 && (
                  <motion.div
                    key="portfolio"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full bg-[#f3e5f5] p-10"
                  >
                    <h2 className="text-4xl font-bold text-[#8e24aa] mb-4">
                      Our Portfolio
                    </h2>
                    <p className="text-lg text-gray-700">
                      Check out our latest projects and collaborations that
                      helped businesses scale successfully.
                    </p>
                  </motion.div>
                )}

                {getCurrentIndex() === 3 && (
                  <motion.div
                    key="contact"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full bg-[#e8f5e9] p-10"
                  >
                    <h2 className="text-4xl font-bold text-[#43a047] mb-4">
                      Contact Us
                    </h2>
                    <p className="text-lg text-gray-700">
                      We’re here to help! Reach out to us at contact@example.com
                    </p>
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
