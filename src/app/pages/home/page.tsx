"use client";
import Image from "next/image";
import map from "@/assets/images/map.jpg";
import chairImage from "@/assets/images/chairImage.jpeg";
import Search from "@/helps/Search";
import { InteriorItemMocks } from "@/_mocks/InteriorItemMocks";
import InteriorItem from "@/helps/InteriorItem";
import ContactForm from "@/helps/InputValidation";
import Footer from "@/helps/Footer";
import Header from "@/helps/Header";
import Information from "@/helps/Information";

export default function HomePage() {
  return (
    <div>
      <div className="w-full max-w-[1920px]   mx-auto  lg:px-0 overflow-x-hidden">
        <Header />
        <div className="relative -mt-[140px] w-full  flex justify-center px-2">
          <div className="relative w-full lg:w-[85%]  min-h-[500px] lg:min-h-[300px]  md:mx-10  rounded-[7px] bg-white">
            <Search />
          </div>
        </div>
      </div>
      <div className="lg:flex lg:justify-center">
        <div className="mt-10  lg:flex lg:flex-col lg:mr-190  lg:ml-0 md:ml-12">
          <span className="text-[22px] lg:text-[35px] font-poppins  font-extrabold text-[#2a2a2a] ml-3">
            {" "}
            EXPLORE SOME OUR LATEST{" "}
          </span>
          <div className="flex flex-row gap-5 ml-3 py-1">
            <span className=" w-17 h-[2px] mt-5 bg-[#ff555b]"></span>
            <span className="text-[22px] lg:text-[35px] font-poppins  text-[#ff555b]  font-extrabold">
              {" "}
              INTERIOR DESGIN WORK
              <span className="text-black">.</span>
            </span>
          </div>
        </div>
      </div>
      <div className="mt-5 lg:flex lg:justify-center">
        <Image
          src={chairImage}
          alt="chair"
          className="rounded-[14px] lg:rounded-[41px] h-[400px] md:w-170 md:h-170 lg:w-170 lg:h-150 px-2 lg:px-10 lg:ml-20"
        />

        <div className="flex flex-col gap-5">
          {InteriorItemMocks.map((service, id) => (
            <div key={id}>
              <InteriorItem
                name={service.name}
                calendarIcon={<service.calendarIcon />}
                calendar={service.calendar}
                description={service.discription}
                arrowIcon={<service.arrowIcon />}
                mapIcon={<service.mapIcon />}
                place={service.place}
                comment={service.comment}
              />
            </div>
          ))}
        </div>
      </div>

      <Information />

      <div className="relative mt-15 lg:flex lg:justify-center">
        <Image
          src={map}
          alt=""
          className="w-full h-330 lg:h-[700px] max-w-[1600px] object-cover"
        />

        <div className="absolute top-160 left-1/2 lg:justify-center transform lg:top-90 -translate-x-1/2 -translate-y-1/2 w-[90%] lg:w-[80%] flex flex-col lg:flex-row gap-6 lg:gap-0">
          <div className="bg-white  lg:rounded-l-[5px] lg:rounded-r-[0px] rounded-[12px]  shadow-[5px]  lg:max-w-[600px]  flex-1 p-6  ">
            <span className="text-[20px] lg:text-[30px]  font-poppins lg:ml-15 font-extrabold text-[#2a2a2a] mb-2 block ">
              DON{"'"}T BE HESITATED
            </span>
            <div className="flex flex-row lg:ml-15 items-center gap-3 mb-4">
              <span className="w-17 h-[2px] bg-[#ff555b]"></span>
              <span className="text-[20px] lg:text-[30px] font-poppins  text-[#ff555b] font-extrabold">
                TALK TO US
              </span>
              <span className="text-[20px] lg:text-[30px]  font-poppins text-[#000000] font-extrabold">
                NOW!
              </span>
            </div>
            <ContactForm />
          </div>

          <div className="lg:flex-1  h-140 lg:h-[570px] lg:max-w-[600px] rounded-[12px] lg:rounded-l-[0px] lg:rounded-r-[5px]   shadow overflow-hidden">
            <iframe
              src="https://www.google.com/maps?q=Yerevan,+Armenia&output=embed"
              width="100%"
              height="100%"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            ></iframe>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
