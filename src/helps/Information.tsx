import Image from "next/image";
import chairImage from "@/assets/images/chairImage.jpeg";
import cafe from "@/assets/images/cafe.jpg";
import table from "@/assets/images/table.jpg";
import place from "@/assets/images/place.jpeg";
import Link from "next/link";
export default function Information() {
  return (
    <div>
      <div className="lg:flex lg:justify-center lg:items-start md:flex md:justify-center  md:mx-15 lg:gap-10  lg:mt-20 mx-4 py-10 lg:ml-30">
        <div className="lg:mt-20 lg:flex lg:flex-col lg:max-w-xl">
          <h2 className="text-2xl lg:text-3xl font-poppins  font-extrabold text-gray-900">
            CHECK OUt WHATS TRENDING IN
          </h2>
          <div className="flex flex-row items-center gap-3   py-2">
            <span className="w-20 h-[2px]  bg-[#ff555b]"></span>
            <span className="text-2xl lg:text-3xl   font-poppins text-[#ff555b] font-extrabold">
              OUR INTERIOR WORK
              <span className="text-gray-900">.</span>
            </span>
          </div>

          <div className="py-2">
            <p className="text-base text-[#7A7A7A] font-poppins  leading-relaxed">
              Lorem Ipsum dolor sit amet, consectetur adipsicing kengan omeg
              kohm tokito adipcingi elit, sed do eismuod larehai med at vero eos
              et suscipit neque rerum molestias accusamus et iusto odio
              dignissimos ducimus qui blanditis.
            </p>

            <div className="py-6">
              <Link
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="inline-block px-6 py-2  font-poppins rounded-md hover:bg-gray-900 duration-300 text-white bg-[#ff555b]"
              >
                Discover Now
              </Link>
            </div>
          </div>
        </div>

        <div className="hidden lg:flex lg:flex-row lg:gap-0">
          <div className="relative w-[370px] h-[500px] rounded-lg overflow-hidden group">
            <Image
              src={chairImage}
              alt="Modern chair design"
              className="w-full h-full  object-cover ransition-all duration-500 group-hover:opacity-50"
            />

            <div className="absolute inset-0 bg-[#ff555b] opacity-0 group-hover:opacity-80 transition-opacity duration-500"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-4 pointer-events-none">
              <h2 className="transform translate-x-120 font-poppins  group-hover:translate-x-0 transition-transform duration-500 text-2xl font-bold">
                Modernized Interior
              </h2>
              <p className="transform -translate-x-120 font-poppins  group-hover:translate-x-0 transition-transform duration-500 mt-2 text-lg">
                Guest Room Decoration
              </p>
            </div>
          </div>

          <div className="rounded-r-xl mt-30 overflow-hidden">
            <Image
              src={cafe}
              alt="Cafe interior"
              className="w-80 h-70 object-cover"
              placeholder="blur"
            />
          </div>

          <div className="lg:flex lg:flex-col lg:mt-40">
            <div className="">
              <Image src={table} alt="Kitchen design" className="w-full h-26" />
            </div>
            <div className="">
              <Image src={place} alt="Living space" className="w-full h-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
