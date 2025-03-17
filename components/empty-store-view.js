"use client";

import { Box, Package } from "lucide-react";
import { useState } from "react";
import NewProductModal from "./new-product-modal";

export default function EmptyStoreView() {

    const [ openNewProduct, setOpenNewProduct ] = useState(false)
    return(
        <section 
            className="flex flex-col items-center justify-center gap-6 w-full h-[80vh]  " 
            >
                <Box 
                    size={100} 
                    strokeWidth={1} 
                    className="text-stone-400 " 
                    />
                    <span 
                        className="flex flex-col w-1/2 max-w-[400px]" 
                        >
                        <p 
                            className="text-[14px] text-center text-stone-700  " 
                            >Your store is empy. You don't any products. Click on 
                            the 'Add a Product' button to add one.</p>
                        <button 
                            onClick={ () => setOpenNewProduct(true)}
                            className="flex items-center gap-1 text-[14px] font-semibold text-white bg-blue-500 py-2 px-4 rounded-[12px] w-fit mx-auto mt-[16px] cursor-pointer " 
                            >Add a Product </button>
                        </span>
                        { openNewProduct && <NewProductModal /> }
            </section>
    )
}