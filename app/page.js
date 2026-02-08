"use client";

import { useState } from "react";
import Image from "next/image";
import { ALL_ICONS } from "@/iconsdata";
import { toast } from "sonner";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

export default function Home() {

  const layoutTransition = {
    type: "spring",
    stiffness: 120,
    damping: 20,
    mass: 0.8,
  };

  const [openIconModal, setOpenIconModal] = useState(false);
  const [openLicenseModal, setOpenLicenseModal] = useState(false);

  const [selectedIcon, setSelectedIcon] = useState({
    name: "",
    link: "",
    tags: [],
    svg: "",
  });

  function copySVG() {
    if (!selectedIcon.svg) return;

    navigator.clipboard
      .writeText(selectedIcon.svg)
      .then(() =>
        toast.success("Icon copied!", {
          style: {
            background: "oklch(0.925 0.084 155.995)",
          },
        })
      )
      .catch(console.error);
  }

  function celebrateDownload() {
    const myPromise = new Promise((resolve) =>
      setTimeout(resolve, 1200)
    );

    toast.promise(myPromise, {
      loading: "Downloading...",
      success: "Download done!",
      error: "Error",
    });
  }

  function ExpandIconModal() {
    return (
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0 backdrop-blur-xs"
          onClick={() => setOpenIconModal(false)}
          initial={{ backgroundColor: "rgba(0,0,0,0)" }}
          animate={{ backgroundColor: "rgba(0,0,0,0.05)" }}
          exit={{ backgroundColor: "rgba(0,0,0,0)" }}
        />

        {/* Shared layout card */}
        <motion.section
          layoutId={selectedIcon.link}
          transition={layoutTransition}
          className="relative z-10 flex flex-col items-center justify-center rounded-xl shadow-sm bg-gradient-to-br from-green-50 to-blue-50 border border-gray-200 w-[350px] aspect-square"
        >
          <motion.img
            layoutId={`icon-img-${selectedIcon.link}`}
            src={`/icons/${selectedIcon.link}.svg`}
            alt={selectedIcon.name}
            className="w-[200px] h-[200px] "
          />

          <div className="flex flex-col items-center w-full p-4">
            <motion.h2
              layoutId={`icon-name-${selectedIcon.link}`}
              className="text-[20px] font-[900]">
              {selectedIcon.name}
            </motion.h2>

            <motion.div
              className="mt-1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {selectedIcon.tags.map((tag, index) => (
                <span
                  key={index}
                  className="text-[12px] text-gray-400"
                >
                  {tag}
                  {index < selectedIcon.tags.length - 1 && " • "}
                </span>
              ))}
            </motion.div>

            <motion.div
              className="flex flex-col gap-2 text-xs w-full mt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <button
                onClick={copySVG}
                className="py-2 w-full bg-black text-white rounded-md"
              >
                Copy icon to clipboard
              </button>

              <a
                href={`/icons/${selectedIcon.link}.svg`}
                download
                onClick={celebrateDownload}
                className="py-2 w-full text-center font-[600] rounded-md border"
              >
                Download icon (svg)
              </a>
            </motion.div>
          </div>
        </motion.section>
      </motion.div>
    );
  }

  function LicenseModal() {
    return (
      <section
        onClick={() => setOpenLicenseModal(false)}
        className="fixed inset-0 z-40 flex items-center justify-center backdrop-blur-xs"
      >
        <div
          onClick={(e) => e.stopPropagation()}
          className="flex flex-col items-center justify-center rounded-xl bg-gradient-to-br from-green-50 to-blue-50 border border-gray-200 w-[400px] aspect-video p-6"
        >
          <h2 className="text-3xl font-[900] mb-6 underline">
            License
          </h2>
          <p className="text-sm text-gray-600 mb-2">
            Nothing legal here.
          </p>
          <p className="text-sm text-gray-600 mb-2">
            The creator is just happy you’re here.
          </p>
          <p className="text-sm text-gray-600">
            Give credit when you use an icon. Enjoy 🥂
          </p>
        </div>
      </section>
    );
  }

  return (
    <div className="py-3 md:py-8 min-h-screen font-[manrope]">
      <header className="flex items-center justify-between mx-auto w-[90%]">
        <h3 className="font-[modak] text-[24px]">
          stickoicons
        </h3>

        <nav
          onClick={() => setOpenLicenseModal(true)}
          className="flex items-center gap-1 text-[14px] text-gray-500 cursor-pointer p-2 rounded-[12px] hover:bg-gradient-to-br from-green-50 to-blue-50 border border-white hover:border-gray-200"
        >
          <Image
            src="/notepad.svg"
            alt="License"
            width={20}
            height={20}
          />
          License
        </nav>
      </header>

      <main className="mt-[120px]">
        <section className="flex flex-col items-center">
          <h1 className="text-gray-900 text-[42px] text-center font-[700] leading-tight">
            Human-like matchstick icons
          </h1>

          <p className="text-[16px] text-gray-500 text-center max-w-[400px] mt-4">
            A minimalist collection of human-like matchstick figures
            that capture emotion and movement with just a few lines.
          </p>
        </section>

        <section className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-x-[50px] gap-y-[25px] max-w-[1150px] mx-auto px-[5%] mt-[86px]">
          {ALL_ICONS.map((icon) => (
            <motion.span
              key={icon.link}
              layoutId={icon.link}
              transition={layoutTransition}
              onClick={() => {
                setSelectedIcon({
                  name: icon.link,
                  link: icon.link,
                  tags: icon.tags,
                  svg: icon.svg,
                });
                setOpenIconModal(true);
              }}
              className="flex flex-col items-center cursor-pointer hover:bg-gradient-to-br from-green-50 to-blue-50 border border-white hover:border-gray-200 rounded-[12px] aspect-square px-2"
            >
              <motion.img
                src={`/icons/${icon.link}.svg`}
                alt={icon.description}
                className="w-[150px] h-[150px]"
                layoutId={`icon-img-${icon.link}`}
              />
              <motion.p
                className="text-[12px] text-gray-500 font-[300] pb-2"
                layoutId={`icon-name-${icon.link}`}
              >
                {icon.link}
              </motion.p>
            </motion.span>
          ))}
        </section>

        <AnimatePresence>
          {openIconModal && <ExpandIconModal />}
        </AnimatePresence>

        {openLicenseModal && <LicenseModal />}
      </main>
    </div>
  );
}
