"use client"

import EmptyStoreView from "@/components/empty-store-view";
import { Edit, Ellipsis, EllipsisVertical, Trash } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function StorePage() {

    const [ openProductMenu, setOpenProductMenu ] = useState(false)

    const products = [
        {
            name: "Kivo gari",
            price: "5.00",
            category: "food",
        },
        {
            name: "Kivo hot pepper",
            price: "2.50",
            category: "food",
        },
        {
            name: "Kivo corn dough",
            price: "4.00",
            category: "food",
        },
        {
            name: "Kivo salt",
            price: "3.40",
            category: "food",
        }
    ];

    function ProductsGrid() {
        return(
            <section className="grid grid-cols-3 lg:grid-cols-4 gap-6">
                { products.map((product) => (
                    <div key={product.name} className="flex gap-2 border border-stone-200 p-1 rounded-[12px] ">
                        <h4 className="w-12 flex items-center justify-center font-semibold text-xl aspect-square bg-teal-100 rounded-[8px]  " >{product.name.slice(0,1)}</h4>
                        <span className="flex flex-1 items-center justify-between  ">
                            <span>
                                <h4 className="font-semibold" >{product.name}</h4>
                                <h6 className="text-[13px] " >{product.price}gh</h6>
                        </span>
                        <span 
                            onClick={ (e) => {
                                e.preventDefault();
                                setOpenProductMenu(true);
                            }}
                            className="relative" >
                            <EllipsisVertical size={14} />
                            {openProductMenu && (
                                <span className="absolute flex flex-col w-[80px] bg-white text-[12px] font-medium dividers p-1 gap-1 border border-stone-200 rounded-sm " >
                                <span className="flex items-center gap-1 hover:bg-teal-200 cursor-pointer rounded-sm px-1 py-[2px] " ><Edit size={14}/>Edit</span>
                                <span className="flex items-center gap-1 hover:bg-red-400 cursor-pointer rounded-sm px-1 py-[2px] " ><Trash size={14}/>Delete</span>
                            </span>)}
                            </span>
                    </span>
                </div>
                ))}
            </section>
        )
    }

    return(
        <div className="w-9/10 mx-auto font-[manrope] my-6 relative" >
            <h1 className="text-3xl font-black" >Store</h1>
            <span className="flex items-center justify-between  border-b border-b-stone-200 mb-[48px] " >
                    <h1 className="text-lg font-black" >My mother's store</h1>
                    <Link
                        href="/store/edit" 
                        className="p-2 hover:bg-stone-200 rounded-full" 
                        ><Ellipsis /></Link>
                </span>
            { products.length > 0 && <ProductsGrid />}
            { products.length < 1 && <EmptyStoreView />}
        </div>
    )
}
