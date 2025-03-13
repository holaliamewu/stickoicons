"use client";

import { useState } from "react"
import Image from "next/image";
import { ALL_ICONS } from "/iconsdata.js"
import { toast } from "sonner";

export default function Home() {

  const [ openIconModal, setOpenIconModal ] = useState(false);
  const [ openLicenseModal, setOpenLicenseModal ] = useState(false);
  const [ openDonateModal, setOpenDonateModal ] = useState(false);
  const [ selectedIcon, setSelectedIcon ] = useState();

  function copySVG() {
    const selectedSVG = selectedIcon.svg;

    navigator.clipboard.writeText(selectedSVG).
    then(
      () =>{ 
        toast.success("Icon copied!",{
          style: {
            background: "oklch(0.925 0.084 155.995)"
          }
        })
      }
    ).catch((error) => { 
    console.log("error: ", error)
    })
  }
  
  function celebrateDownload() {
        const myPromise = new Promise((resolve) => {
          setTimeout(() => {
            resolve({ name: 'My toast' });
          }, 3000);
        });
		
        toast.promise(myPromise, {
          background: 'oklch(0.91 0.096 180.426)',
          loading: 'Downloading...',
          success: "Download done!",
          error: 'Error',
        });
      }

  function ExpandIconModal() {
        return(
        <section 
              onClick={() => setOpenIconModal(false)} 
              className="flex items-center justify-center fixed top-0 left-0 min-w-[450px] w-screen h-[100%] backdrop-blur-xs"
            >
              <div 
                onClick={(e) => e.stopPropagation()} 
                className="flex flex-col items-center justify-center rounded-xl shadow-sm bg-gradient-to-br from-green-50 to-blue-50 border border-gray-200 w-[350px] aspect-square mx-auto"
              >
                <span className="">
                  <Image src={`/icons/${selectedIcon.link}.svg`} alt="someone running" width={200} height={200} />
                </span>
                <div className="flex flex-col items-center rounded-r-[12px] w-full p-4">
                  <h2 className="text-[20px] font-[900] " >{selectedIcon.name}</h2>
                  <span>
                {selectedIcon.tags.map((tag, index) => (
                  <span key={index} className="text-[12px] text-gray-400">
                    {tag}{index < selectedIcon.tags.length - 1 && " • "}
                  </span>
                  ))}
                    </span>
                  <span className="flex flex-col gap-2 text-xs w-full mt-6 mb-2">
                    <button className="border-[0.5px] py-2 w-full bg-black text-white font-[300] rounded-md " onClick={ copySVG }>Copy icon to clipboard</button>
                    <a  className="border-[0.5px] py-2 w-full text-center font-[600] rounded-md" href={`/icons/${selectedIcon.link}.svg`} onClick={ celebrateDownload } download >Download icon (svg)</a>
                  </span>
                </div>
              </div>
            </section>)
  }

  function LicenseModal() {
        return(
        <section 
              onClick={() => setOpenLicenseModal(false)} 
              className="flex items-center justify-center fixed top-0 left-0 min-w-[450px] w-screen h-[100%] backdrop-blur-xs"
            >
              <div 
                onClick={(e) => e.stopPropagation()} 
                className="flex flex-col items-center justify-center rounded-xl shadow-sm bg-gradient-to-br from-green-50 to-blue-50 border border-gray-200 w-[400px] aspect-video mx-auto"
              >
                <h2 className="text-3xl font-[900] mb-6 underline" >License</h2>
                <h4 className="text-sm text-gray-600 mb-2 " >Nothing legal here. </h4>
                <h4 className="text-sm text-gray-600 mb-2 " >The creator is actually happy you are here. </h4>
                <h4 className="text-sm text-gray-600 " >Just give some credit whenever you use an icon.</h4>
                <h4 className="text-sm text-gray-600 " >Enjoy🥂.</h4>
              </div>
            </section>)
  }

  function DonateModal() {
        return(
        <section 
              onClick={() => setOpenDonateModal(false)} 
              className="flex items-center justify-center fixed top-0 left-0 min-w-[450px] w-screen h-[100%] backdrop-blur-xs"
            >
              <div 
                onClick={(e) => e.stopPropagation()} 
                className="flex flex-col items-center justify-center rounded-xl shadow-sm bg-gradient-to-br from-green-50 to-blue-50 border border-gray-200 w-[350px] aspect-square mx-auto"
              >
                <h2 className="" >Donate</h2>
                <h2 className="" >main content</h2>
              </div>
            </section>)
  }

  return (
    <div className="py-3 md:py-8 min-w-[450px] min-h-screen font-[manrope]  ">
        <header className="flex items-center justify-between mx-auto w-[90%] " >
          <h3 className="font-[modak] text-[24px] " >stickoicons</h3>
          <span className="flex gap-4 text-[14px] font-light text-gray-500 " >
              <nav 
                onClick={ () => setOpenLicenseModal(true)} 
                className="gap-1 items-center flex hover:bg-gradient-to-br from-green-50 to-blue-50 border border-white hover:border-gray-200 cursor-pointer p-2 rounded-[12px] " >
                  <Image src="/notepad.svg" alt="notepad icon" width={20} height={20} />License</nav>
              {/* <nav 
                onClick={ () => setOpenDonateModal(true)} 
                className="gap-1 items-center hidden md:flex hover:bg-gradient-to-br from-green-50 to-blue-50 border border-white hover:border-gray-200 cursor-pointer p-2 rounded-[12px] " >
                <Image src="/badge.svg" alt="badge icon" width={20} height={20} />Donate</nav>
              <nav 
                // onClick={ () => setOpenMoreModal(true)} 
                className="flex gap-1 items-center hover:bg-gradient-to-br from-green-50 to-blue-50 border border-white hover:border-gray-200 cursor-pointer p-2 rounded-[12px] " >
                <Image src="/menu.svg" alt="menu icon" width={20} height={20} /></nav> */}
          </span>
        </header>
        <main className="mt-[86px] md:mt-[120px] w-full" >
            <section className="flex flex-col justify-center mx-auto w-fit " >
              <h1 className="text-gray-900 text-[48px] w-[450px] text-center font-[800] leading-tight " >Human-like matchstick icons</h1>
              <p className="text-[16px] font-[600] md:font-[400] text-gray-500 text-center mx-auto w-[400px] mt-[16px] " >A minimalist collection of human-like matchstick figures that capture emotion and movement with just a few lines. Enjoy🥂</p>
              {/* {<span className="border-[1px] border-gray-600/50 py-[10px] px-[2px] pr-[15px] pl-[40px] rounded-full relative w-fit mx-auto mt-[24px] " >
                  <input className="text-[12px] outline-none " placeholder="Type to search for icons" />
                  <Image src="/search.svg" alt="search_icon" width={16} height={16} className="absolute top-[16px] left-[20px] " />
              </span>} */}
            </section>
            <section className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8  gap-x-[50px] gap-y-[25px] min-w-[400px] lg:w-[90%] max-w-[1150px] mx-auto px-[5%] md:px-0 mt-[86px] " >
            {ALL_ICONS.map(icon => ( 
              <span 
                  onClick={ () => setSelectedIcon({name: icon.name, link: icon.link, tags: icon.tags, svg: icon.svg})}
                  className="flex flex-col hover:bg-gradient-to-br from-green-50 to-blue-50 border border-white hover:border-gray-200 rounded-[12px] min-w-[50px] md:min-w-[100px]" key={icon.link}>
                  <Image src={`/icons/${icon.link}.svg`} onClick={ () => setOpenIconModal(true)}  className="cursor-pointer min-w-[50px] md:min-w-[100px] " alt="gym icon v2" width={100} height={100}  />
                  <p className="text-[12px] text-gray-500 font-[300] w-fit pb-2 rounded-full mx-auto text-center  " >{icon.name}</p>
            </span>))}
            </section>
            {openIconModal && <ExpandIconModal />}
            {openLicenseModal && <LicenseModal />}
            {/* {openDonateModal && <DonateModal />} */}
        </main>
    </div>
  );
}
