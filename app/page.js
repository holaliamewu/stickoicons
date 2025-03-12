"use client";

import { useState } from "react"
import Image from "next/image";
import { ALL_ICONS } from "/iconsdata.js"

export default function Home() {

  const [ openIconModal, setOpenIconModal ] = useState(false);

  return (
    <div className="py-8 min-h-screen mx-auto font-[manrope]  ">
        <header className="flex items-center justify-between mx-auto w-[90%] " >
          <h3 className="font-[modak] text-[24px] " >stickoicons</h3>
          <span className="flex gap-4 text-[14px] font-light text-gray-500 " >
              <nav className="gap-1 items-center hidden md:flex hover:bg-gray-600/5 cursor-pointer p-2 rounded-[12px] " ><Image src="/notepad.svg" alt="notepad icon" width={20} height={20} />License</nav>
              <nav className="gap-1 items-center hidden md:flex hover:bg-gray-600/5 cursor-pointer p-2 rounded-[12px] " ><Image src="/badge.svg" alt="badge icon" width={20} height={20} />Donate</nav>
              <nav className="flex gap-1 items-center hover:bg-gray-600/5 cursor-pointer p-2 rounded-[12px] " ><Image src="/menu.svg" alt="menu icon" width={20} height={20} /></nav>
          </span>
        </header>
        <main className="mx-auto mt-[120px]" >
            <section className="flex flex-col justify-center mx-auto w-fit " >
              <h1 className="text-[48px] text-center font-bold " >Human-like matchstick<br /> icons</h1>
              <span className="border-[1px] border-gray-600/50 py-[10px] px-[2px] pr-[15px] pl-[40px] rounded-full relative w-fit mx-auto mt-[24px] " >
                  <input className="text-[12px] outline-none " placeholder="Type to search for icons" />
                  <Image src="/search.svg" alt="search_icon" width={16} height={16} className="absolute top-[16px] left-[20px] " />
              </span>
            </section>
            <section className="grid grid-cols-4 md:grid-cols-8  gap-x-[50px] gap-y-[25px] w-[90%] max-w-[1150px] mt-[86px] mx-auto " >
            {ALL_ICONS.map(icon => ( <span className="group flex flex-col relative " key={icon.link}><Image src={`/icons/${icon.link}.svg`} onClick={ () => setOpenIconModal(true)}  className="cursor-pointer min-w-[50px] md:min-w-[100px] hover:bg-gray-600/5 " alt="gym icon v2" width={100} height={100}  />
            <p className="absolute -bottom-1 text-[12px] bg-red-300 w-full mx-auto hidden group-hover:block" >{icon.name}</p>
            </span>))}
            </section>
            {openIconModal && (
            <section 
              onClick={() => setOpenIconModal(false)} 
              className="flex items-center justify-center fixed top-0 left-0 w-screen h-screen backdrop-blur-xs"
            >
              <div 
                onClick={(e) => e.stopPropagation()} 
                className="flex items-center justify-center rounded-[12px] shadow-xs bg-gradient-to-br from-green-50 to-blue-50 w-[400px] aspect-video mx-auto"
              >
                <span className="flex w-2/5 h-full">
                  <Image src="/icons/runningv1.svg" alt="someone running" width={200} height={200} />
                </span>
                <div className="flex flex-col items-center justify-between h-full rounded-r-[12px] w-3/5 p-4">
                  <h2>running-v1</h2>
                  <h2 className="text-[12px] text-gray-400">sports athlete</h2>
                  <span className="flex flex-col gap-2 text-xs w-full">
                    <button className="border-[0.5px] py-1 w-full rounded-md">Copy to clipboard</button>
                    <button className="border-[0.5px] py-1 w-full rounded-md">Download icon</button>
                  </span>
                </div>
              </div>
            </section>
          )}

        </main>
    </div>
  );
}
