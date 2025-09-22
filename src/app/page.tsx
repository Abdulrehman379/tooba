"use client"
import React, { useState } from "react"

const Page: React.FC = () => {
  const [activePage, setActivePage] = useState<"home" | "about" | "contact">("home")

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans flex flex-col">
      {/* Navbar */}
      <header className="bg-white shadow-md p-4 fixed w-full top-0 z-10">
        <nav className="flex justify-center gap-8 font-medium">
          <button
            onClick={() => setActivePage("home")}
            className={`hover:text-blue-600 ${activePage === "home" ? "text-blue-600 font-bold" : ""}`}
          >
            Home
          </button>
          <button
            onClick={() => setActivePage("about")}
            className={`hover:text-blue-600 ${activePage === "about" ? "text-blue-600 font-bold" : ""}`}
          >
            About
          </button>
          <button
            onClick={() => setActivePage("contact")}
            className={`hover:text-blue-600 ${activePage === "contact" ? "text-blue-600 font-bold" : ""}`}
          >
            Contact
          </button>
        </nav>
      </header>

      <main className="flex-1 pt-24 px-6">
        {/* Home Page */}
        {activePage === "home" && (
          <section className="text-center max-w-3xl mx-auto space-y-6">
            <h1 className="text-4xl font-bold mb-4 text-blue-700">Welcome to Abdul Rehman's Website</h1>
            <p className="text-lg text-gray-600">
              Ye Home Page hai jo Next.js 15 aur Tailwind CSS ke sath build kiya gaya hai.
              Is project ka maqsad aapko ek simple aur professional design dikhana hai.
            </p>
            <img
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
              alt="Next.js Home"
              className="mx-auto rounded-xl shadow-lg w-128 max-w-2xl"
            />
            <p className="text-lg text-gray-600">
              Next.js ek React framework hai jo performance, SEO aur scalability ke liye famous hai. 
              Aap iske zariye dynamic websites, blogs aur professional applications banasakte ho.
            </p>
            <p className="text-lg text-gray-600">
              Tailwind CSS ke sath, styling aur responsive design banana aur bhi easy ho jata hai.
              Ye dono tools milkar ek strong combination banate hain jo modern development ke liye best hai.
            </p>
          </section>
        )}

        {/* About Page */}
        {activePage === "about" && (
          <section className="max-w-3xl mx-auto space-y-6 text-center">
            <h2 className="text-3xl font-bold mb-4 text-blue-700">About Us</h2>
            <p className="text-lg text-gray-600">
              Ye About Page hai. Abdul Rehman ka mission hai ke students aur developers ko modern 
              web technologies ke bare me awareness mile aur wo apne projects easily build kar saken.
            </p>
            <p className="text-lg text-gray-600">
              Next.js ko use karte hue, aap websites ko fast aur SEO-friendly bana sakte ho.
              Ye React ke upar build hai aur aapko server-side rendering, static site generation,
              aur API routes jaisi features provide karta hai.
            </p>
            <p className="text-lg text-gray-600">
              Abdul Rehman believe karta hai ke clean aur professional design hi ek website ki 
              success ka main factor hai. Isi wajah se Tailwind CSS ka istemal kiya gaya hai.
            </p>
          </section>
        )}

        {/* Contact Page */}
        {activePage === "contact" && (
          <section className="max-w-3xl mx-auto space-y-6 text-center">
            <h2 className="text-3xl font-bold mb-4 text-blue-700">Contact Us</h2>
            <p className="text-lg text-gray-600">
              Agar aapko koi sawal hai ya aap project discuss karna chahte ho to niche diye gaye 
              email aur phone number par rabta kar sakte ho.
            </p>
            <div className="space-y-2">
              <a href="mailto:abdulrehmanbhatti976@gmail.com" className="block text-blue-600 hover:underline">
                📧 abdulrehmanbhatti976@gmail.com
              </a>
              <a href="tel:+923458229007" className="block text-blue-600 hover:underline">
                📞 345 8229007
              </a>
            </div>
            <p className="text-lg text-gray-600">
              Abdul Rehman hamesha developers ki madad karne ke liye available hain. 
              Aap unse direct rabta kar ke guidance aur support hasil kar sakte ho.
            </p>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white shadow-inner text-center py-6 text-sm text-gray-500">
        © {new Date().getFullYear()} Abdul Rehman | Built with Next.js 15 & Tailwind CSS
      </footer>
    </div>
  )
}

export default Page
