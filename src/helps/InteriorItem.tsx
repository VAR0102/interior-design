import { type ReactNode } from "react";

interface InteriorProps {
  name: string;
  calendarIcon: ReactNode;
  calendar: string;
  description: string;
  arrowIcon: ReactNode;
  mapIcon: ReactNode;
  place: string;
  comment: string;
}

const InteriorItem = ({
  name,
  calendarIcon,
  calendar,
  description,
  arrowIcon,
  mapIcon,
  place,
  comment,
}: InteriorProps) => {
  return (
    <>
      <div className="flex flex-col mt-5 lg:mt-0 gap-7 ml-3  md:mx-auto md:ml-15">
        <span className="text-[20px] text-[#2a2a2a] font-poppins mt-5  lg:pt-9 font-extrabold">
          {name}
        </span>

        <div className="h-px bg-[#eeeeee] -mt-4 w-[97%]"></div>

        <div className="hidden lg:flex lg:flex-row gap-7">
          <div className="hidden lg:flex lg:flex-col space-y-9">
            <div className="flex flex-row gap-3 w-60 mt-2">
              {calendarIcon}
              <span className="text-[15px] text-[#7a7a7a] font-poppins  -mt-1">
                {calendar}
              </span>
            </div>
            <div className="hidden lg:flex lg:flex-row gap-3 items-end text-center">
              {mapIcon}
              <span className="text-[15px] text-[#7a7a7a] font-poppins">
                {place}
              </span>
            </div>
          </div>
          <div className="hidden lg:flex lg:flex-col space-y-10">
            <div className="hidden lg:flex lg:flex-row gap-2 text-center items-center group">
              <a
                href="#"
                className="flex gap-2 text-[15px] lg:text-[15px] text-[#2a2a2a] font-poppins  transition-colors group-hover:text-[#ff555b]  font-extrabold duration-300"
              >
                {description}
                <span className="text-[#2a2a2a] group-hover:text-[#ff555b] font-poppins  transition-colors duration-300">
                  {arrowIcon}
                </span>
              </a>
            </div>
            <span className="hidden mr-34 lg:flex text-[15px] text-[#7a7a7a] font-poppins">
              {comment}
            </span>
          </div>
        </div>

        <div className="lg:hidden flex flex-row gap-3">
          {calendarIcon}
          <span className="text-[15px] text-[#7a7a7a] font-poppins  -mt-1">
            {calendar}
          </span>
        </div>

        <div className="lg:hidden flex flex-row gap-2 text-center items-center group">
          <a
            href="#"
            className="flex gap-2 text-[16px] lg:text-[17px] text-[#2a2a2a] font-poppins  group-hover:text-[#ff555b]  font-extrabold duration-300"
          >
            {description}
            <span className="text-[#2a2a2a] group-hover:text-[#ff555b] font-poppins  transition-colors duration-300">
              {arrowIcon}
            </span>
          </a>
        </div>

        <div className="lg:hidden flex flex-row gap-3 items-end text-center">
          {mapIcon}
          <span className="text-[15px] text-[#7a7a7a] font-poppins">
            {place}
          </span>
        </div>
        <span className="lg:hidden lg:pr-50 text-[16px] text-[#7a7a7a] font-poppins">
          {comment}
        </span>
      </div>
    </>
  );
};
export default InteriorItem;
