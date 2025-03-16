import Navbar from "@/components/navbar";

export default function StoreLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main className="flex w-full " >
            <Navbar />
            <section className="flex-1" >
                {children}
            </section>
        </main>
       </body>
    </html>
  );
}
