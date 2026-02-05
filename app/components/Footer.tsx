import Image from "next/image";
import { FaLinkedinIn, FaYoutube, FaInstagram } from "react-icons/fa";


export default function Footer() {
    return (
        <footer className="bg-gray-100 px-20 py-14 rounded-2xl mx-10 mb-10">
            <div className="grid md:grid-cols-5 gap-10 items-start">
                <div>
                    <Image
                        src="https://snssquare.com/images/square_logo_black.png"
                        alt="SNS Square Logo"
                        width={130}
                        height={130}
                    />
                </div>

                <div>
                    <h3 className="font-semibold text-lg mb-4">Agentic Workbench</h3>

                    <p className="mb-2">Foundation Agent</p>
                    <p>Industrial Solutions</p>
                </div>

                <div>
                    <h3 className="font-semibold text-lg mb-4">Company</h3>

                    <p className="mb-2">About Us</p>
                    <p className="mb-2">Blog</p>
                    <p className="mb-2">Contact Us</p>
                    <p className="mb-2">Privacy policy</p>
                    <p>Terms of Service</p>
                </div>

                <div>
                    <h3 className="font-semibold text-lg mb-4">Address</h3>

                    <p>
                        BLOCK-L, Embassy Tech Village,
                        Outer Ring Rd,
                        Devarabisanahalli, Bellandur,
                        Bengaluru, Karnataka 560103
                    </p>
                </div>

                <div>
                    <h3 className="font-semibold text-lg mb-4">Email</h3>

                    <p className="mb-4">info@snssquare.com</p>

                    <div className="flex gap-4 text-2xl">
                        <div className="flex gap-4 mt-4">

                            <a
                                href="#"
                                className="w-10 h-10 flex items-center justify-center rounded-full border 
             hover:bg-[#0077B5] hover:text-white hover:border-[#0077B5] 
             transition duration-300"
                            >
                                <FaLinkedinIn size={18} />
                            </a>

                            <a
                                href="#"
                                className="w-10 h-10 flex items-center justify-center rounded-full border 
             hover:bg-[#FF0000] hover:text-white hover:border-[#FF0000] 
             transition duration-300"
                            >
                                <FaYoutube size={18} />
                            </a>


                            <a
                                href="#"
                                className="w-10 h-10 flex items-center justify-center rounded-full border 
             hover:text-white hover:border-transparent
             hover:bg-gradient-to-r hover:from-pink-500 hover:via-red-500 hover:to-yellow-500
             transition duration-300"
                            >
                                <FaInstagram size={18} />
                            </a>


                        </div>

                    </div>
                </div>
            </div>

            <div className="border-t mt-10 pt-6 text-sm">
                © 2025 SNS Square. All rights reserved.
            </div>

        </footer>
    );
}
