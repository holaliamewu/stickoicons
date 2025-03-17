import { X } from "lucide-react";

export default function NewProductModal() {
    return(
        <section className="absolute left-0 top-0 flex items-center justify-center backdrop-blur-xs w-[100%] h-[100%] " >
            <main className="w-[400px] bg-white border border-stone-100 p-4 rounded-[12px] " >
                <span className="flex items-center justify-between" >
                        <h1 className="text-2xl font-bold" >Add New Product</h1>
                        <span  ><X size={14} /></span>
                    </span>
                <form className="" >
                    <p className="text-[12px] text-stone-500 font-medium mb-2 " >Fill out the details of your new product below.</p>
                    <section className="flex flex-col text-[14px] gap-4 " >
                        <span className="flex flex-col gap-1" >
                            <label className="" >Product name</label>
                            <input 
                                type="text" 
                                placeholder="Product Name" 
                                className="border-1 border-stone-200 rounded-[8px] px-2 py-1 " />
                        </span>
                        <span className="flex flex-col gap-1" >
                            <label className="" >Price</label>
                            <input 
                                type="number" 
                                placeholder="1.00" 
                                className="border-1 border-stone-200 rounded-[8px] px-2 py-1 " />
                        </span>
                        <span className="flex flex-col gap-1" >
                            <label className="" >Product category</label>
                            <input 
                                type="text" 
                                placeholder="Product Name" 
                                className="border-1 border-stone-200 rounded-[8px] px-2 py-1 " />
                        </span>
                        <button className="bg-blue-600 text-white text-[14px] font-semibold p-2 rounded-[6px] " >Add Product</button>
                    </section>
                </form>
            </main>
        </section>
    )
}