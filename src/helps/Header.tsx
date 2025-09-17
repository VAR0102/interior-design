import DesignIcon from "@/assets/icons/designIcon";
import { useState, useEffect } from "react";
import Image from "next/image";
import furniturImage from "@/assets/images/furnitureImage.jpg";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div>
      <div className="relative lg:h-[800px]   h-[650px]  overflow-hidden">
        <Image
          src={furniturImage}
          alt="Furniture"
          fill
          priority
          className="object-cover lg:scale-110 scale-120 brightness-20 opacity-85"
        />
        <div
          className={`w-full flex justify-between gap-0 lg:justify-center lg:pt-0 items-center px-4 pt-6 md:pt-8 transition-colors duration-400 z-50
    ${isSticky ? "mb-2  fixed left-0 right-0 top-0 bg-[#2a2a2a]" : ""}`}
        >
          <div className="lg:hidden flex items-center gap-2 z-10 ">
            <DesignIcon />
            <span className="text-white font-poppins text-xl  font-extrabold">
              D E S I G N E R
            </span>
          </div>

          <div className="hidden lg:flex  lg:items-center gap-100 px-10 py-1 z-50 ">
            <div className="flex items-center font-poppins  gap-2 text-white  font-bold text-[20px]">
              <DesignIcon />
              <span> D E S I G N E R</span>
            </div>

            <div className="flex items-center text-center gap-12  text-[15px]">
              <a
                href="#"
                className={`text-[#ff555b] font-poppins   bg-white ${
                  isSticky
                    ? "rounded-[7px] px-4 py-2"
                    : "px-5 py-3 rounded-b-[10px] border-t-4  border-red-400"
                }`}
              >
                Homepage
              </a>

              <a
                href="#"
                className="text-white hover:text-[#ff555b] font-poppins  transition-colors"
              >
                About Us
              </a>
              <a
                href="#"
                className="text-white hover:text-[#ff555b]  font-poppins  transition-colors"
              >
                Explore Work
              </a>
              <a
                href="#"
                className="text-white hover:text-[#ff555b] font-poppins  transition-colors"
              >
                Trending
              </a>
              <a
                href="#"
                className="text-white hover:text-[#ff555b] font-poppins  transition-colors"
              >
                Contact Us
              </a>
            </div>
          </div>

          <div className="relative z-50">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="bg-white px-4 py-3 rounded-lg shadow-md hover:bg-gray-100 transition-colors lg:hidden"
            >
              <div className="space-y-1.5">
                <span className="block w-6 h-0.5 bg-gray-700"></span>
                <span className="block w-6 h-0.5 bg-gray-700"></span>
                <span className="block w-6 h-0.5 bg-gray-700"></span>
              </div>
            </button>
          </div>
        </div>
        <div
          className={`fixed left-0 right-0 z-40 bg-[#2a2a2a] shadow-xl rounded-b-lg overflow-hidden transition-all duration-600 ease-in-out lg:hidden
    ${
      menuOpen
        ? `h-75 opacity-100 ${
            isSticky ? "h-75 pt-15  top-0" : "pt-0 mx-4 top-20"
          }`
        : "h-0 opacity-0"
    }`}
        >
          <button
            className="absolute top-5 right-5 text-white text-2xl"
            onClick={() => setMenuOpen(false)}
          ></button>

          <nav className="flex flex-col text-base font-poppins mt-5 text-white w-full">
            <div
              className={`flex flex-col ${
                isSticky ? "space-y-2" : "space-y-4"
              } px-6`}
            >
              <a
                href="#"
                className="text-center text-[#f25358] font-poppins hover:opacity-80"
              >
                HomePage
              </a>
              <div className="h-px bg-[#383838] w-full"></div>
              <a
                href="#"
                className="text-center font-poppins hover:text-[#f25358]"
              >
                About Us
              </a>
              <div className="h-px bg-[#383838] w-full"></div>
              <a
                href="#"
                className="text-center font-poppins  hover:text-[#f25358]"
              >
                Explore Work
              </a>
              <div className="h-px bg-[#383838] w-full"></div>
              <a
                href="#"
                className="text-center font-poppins  hover:text-[#f25358]"
              >
                Trending
              </a>
              <div className="h-px bg-[#383838] w-full"></div>
              <a
                href="#"
                className="text-center font-poppins  hover:text-[#f25358]"
              >
                Contact Us
              </a>
            </div>
          </nav>
        </div>

        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
          <div className="mb-2">
            <span
              className={`text-white font-extrabold font-poppins text-2xl md:text-3xl lg:text-[20px]`}
            >
              WE PROVIDE EVERYTHING
            </span>
          </div>
          <div className=" lg:flex lg:flex-row gap-4">
            <div className="mb-2">
              <h2
                className={`text-[#ff555b]  font-poppins  font-extrabold  text-5xl md:text-6xl lg:text-[50px]`}
              >
                INTERIOR
              </h2>
            </div>

            <div className="mb-8">
              <h2 className="text-white font-poppins   font-extrabold text-5xl md:text-6xl lg:text-[50px]">
                DESIGNER
              </h2>
            </div>
          </div>
          <div>
            <button
              onClick={() => setIsActive(!isActive)}
              className={` px-6 py-3 transition-all duration-300 font-poppins hover:bg-[#ff555b] cursor-pointer  hover:text-white rounded-[8px] text-[14px] font-semibold ${
                isActive
                  ? "bg-[#ff555b] text-white shadow-lg"
                  : "bg-white text-[#ff555b]  shadow-md"
              }`}
            >
              Discover More
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
