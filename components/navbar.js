import Link from "next/link";
import { FileChartColumnIncreasing, Settings, Store, Truck } from "lucide-react";

export default function Navbar() {
    return(
        <section 
            className="flex flex-col item-cener justify-between py-[24px] bg-green-100 rounded-r-[12px] w-1/4 h-screen font-[manrope] " 
            >
                <div className="flex flex-col w-[80%] mx-auto " >
                    <span className="text-xl font-[800] " >MicroStore</span>
                    <nav className="flex flex-col text-[15px] font-[500] mt-[24px] " >
                        <Link 
                            href="/store" 
                            className="flex gap-2 hover:bg-green-300 p-2 rounded-xl hover:font-[500]"
                            ><Store />Store</Link>
                        <Link 
                            href="/store/orders" 
                            className="flex gap-2 hover:bg-green-300 p-2 rounded-xl hover:font-[500]"
                            ><Truck />Orders</Link>
                        <Link 
                            href="/store/report" 
                            className="flex gap-2 hover:bg-green-300 p-2 rounded-xl hover:font-[500]"
                            ><FileChartColumnIncreasing />Report</Link>
                        <Link 
                            href="/store/settings" 
                            className="flex gap-2 hover:bg-green-300 p-2 rounded-xl hover:font-[500]"
                            ><Settings />Settings</Link>
                    </nav> 
                </div>
                <div className="w-[90%] px-[16px] py-[12px] rounded-[12px] bg-white mx-auto" >
                        <h4 className="text-[13px] font-bold" >Afua Duncan</h4>
                        <h4 className="text-[12px]" >afuaduncan@gmail.com</h4>
                        <button className="text-[12px] text-red-400 font-semibold underline" >Log out</button>
                    </div>
            </section>
    )
}