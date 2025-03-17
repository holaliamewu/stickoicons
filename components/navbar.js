import Link from "next/link";
import { FileChartColumnIncreasing, LogOut, Settings, Store, Truck } from "lucide-react";

export default function Navbar() {
    return(
        <section 
            className="flex flex-col justify-between py-[24px] bg-green-100 rounded-r-[12px] w-1/4 max-w-[300px] h-screen font-[manrope] " 
            >
                <div className="flex flex-col w-[80%] mx-auto " >
                    <span className="text-xl font-[800] " >MicroStore</span>
                    <nav className="flex flex-col text-[15px] font-[500] mt-[24px] text-stone-600 " >
                        <Link 
                            href="/store" 
                            className="flex gap-2 hover:bg-green-300 p-2 rounded-xl hover:font-[600] hover:text-stone-800"
                            ><Store />Store</Link>
                        <Link 
                            href="/store/orders" 
                            className="flex gap-2 hover:bg-green-300 p-2 rounded-xl hover:font-[600] hover:text-stone-800"
                            ><Truck />Orders</Link>
                        <Link 
                            href="/store/report" 
                            className="flex gap-2 hover:bg-green-300 p-2 rounded-xl hover:font-[600] hover:text-stone-800"
                            ><FileChartColumnIncreasing />Report</Link>
                        <Link 
                            href="/store/settings" 
                            className="flex gap-2 hover:bg-green-300 p-2 rounded-xl hover:font-[600] hover:text-stone-800"
                            ><Settings />Settings</Link>
                    </nav> 
                </div>
                <div className="flex gap-2 w-[90%] px-[12px] py-[9px] rounded-[12px] bg-white mx-auto " >
                    <h4 className="flex items-center justify-center w-[42px] h-[42px] text-[14px]  bg-gradient-to-br from-white to-orange-200 font-bold rounded-full border border-stone-100 " >AD</h4>
                    <div className="" >
                            <h4 className="text-[13px] font-bold" >Afua Duncan</h4>
                            <h4 className="text-[12px] text-stone-500 font-medium " >afuaduncan@gmail.com</h4>
                            <button 
                                className="flex items-center gap-1 mt-1  border-b border-b-red-300" 
                                >
                                    <h6 
                                        className="text-[10px] text-red-400 font-medium "
                                        >Log Out</h6><LogOut size={12} color="red"/></button>
                        </div>
                    </div>
            </section>
    )
}