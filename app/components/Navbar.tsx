"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);



    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                setOpen(false);
            }
        }

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <nav className="sticky top-0 z-50 flex justify-between items-center px-16 py-4 bg-white border-b border-gray-200">


            <Image
                src="https://snssquare.com/images/square_logo_black.png"
                alt="logo"
                width={140}
                height={40}
            />


            <div className="flex gap-8 items-center text-gray-700 font-medium">


                <div ref={ref} className="relative">
                    <button
                        onClick={() => setOpen(!open)}
                        className="hover:text-blue-600"
                    >
                        Agentic Workbench ▾
                    </button>

                   {mounted && open && (

                        <div className="absolute top-12 left-0 w-72 bg-white shadow-2xl rounded-xl p-4 space-y-3 border">

                            <p className="hover:bg-gray-100 p-2 rounded-lg cursor-pointer">
                                Foundation Agents
                            </p>

                            <p className="hover:bg-gray-100 p-2 rounded-lg cursor-pointer">
                                Industry Solutions
                            </p>

                            <p className="hover:bg-gray-100 p-2 rounded-lg cursor-pointer">
                                Customer Solutions
                            </p>

                        </div>
                    )}
                </div>

                <a href="#">Use Cases</a>
                <a href="#">Who we are</a>
                <a href="#">Careers</a>

                <a href="#" className="text-blue-600 font-semibold">
                    Blogs
                </a>

                <button className=" text-white px-5 py-2 rounded-lg">
                    Sign Up
                </button>

                <button className="border border-gray-400 px-5 py-2 rounded-lg hover:bg-gray-100">
                    Contact Us
                </button>

            </div>
        </nav>
    );
}
