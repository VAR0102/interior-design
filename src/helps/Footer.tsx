import FaceBookIcon from "@/assets/icons/FaceBookIcon";
import LinkedinIcon from "@/assets/icons/LinkedinIcon";
import RedDesignIcon from "@/assets/icons/RedDesignIcon";
import Arrow from "@/assets/icons/SubmitArrowIcon";
import TwitterIcon from "@/assets/icons/TwitterIcon";
import Upload from "@/assets/icons/UploadIcon";
import Input from "@/components/input";
import { useRouter } from "next/navigation";
import { useState, useRef, useEffect } from "react";

export default function Footer() {
  const style =
    "flex flex-col gap-6 lg:gap-5 text-[#7c7c7c] lg:mt-7  items-center text-center justify-center mt-10  lg:items-start lg:text-left";
  const [form, setForm] = useState({
    title: "",
  });

  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formEl = e.currentTarget;
    if (!formEl.checkValidity()) {
      formEl.reportValidity();
      return;
    }

    router.push("/");
  };
  return (
    <div className="mt-10 mx-auto px-4">
      <div className="flex flex-col   lg:flex-row lg:justify-center md:justify-center md:items-center lg:items-start lg:gap-65">
        <div className="flex flex-col items-center text-center   lg:items-start lg:text-left max-w-lg">
          <div className="flex items-center justify-cente">
            <RedDesignIcon />
            <span className="text-[#2a2a2a] text-[30px] font-poppins  font-extrabold">
              D E S I G N E R
            </span>
          </div>
          <p className="leading-7 lg:w-100 lg:ml-3 text-[15px] text-[#7a7a7a] font-poppins  mt-4">
            Designer is free Bootstrap v5.1.3 CSS template. Everyone can get the
            best HTML CSS templates from TemplateMo website.
          </p>
        </div>
        <div>
          <div className="lg:flex lg:flex-row gap-15  mr-10">
            <div className={`${style} font-poppins`}>
              <h2 className="text-lg text-[#2a2a2a]  font-bold">
                Our Location
              </h2>
              <p className="py-3">Sunny Isles Beach,</p>
              <p className="">Florida 33160,</p>
              <p className="-mt-4">United States</p>
            </div>

            <div className={`${style} font-poppins`}>
              <h2 className="text-lg text-[#2a2a2a] font-bold">
                Customer Care
              </h2>
              <a href="tel:0100200340" className="hover:text-[#ff555b]">
                010-020-0340
              </a>
              <a href="tel:0900800760" className="hover:text-[#ff555b]">
                090-080-0760
              </a>
              <a
                href="mailto:info@company.com"
                className="hover:text-[#ff555b]"
              >
                info@company.com
              </a>
            </div>

            <div className={`${style} font-poppins`}>
              <h2 className="text-lg text-[#2a2a2a] font-bold">Follow Us</h2>
              <div className="flex flex-row gap-3 items-center">
                <FaceBookIcon />
                <a href="https://www.facebook.com">Facebook</a>
              </div>
              <div className="flex flex-row gap-3 items-center">
                <TwitterIcon />
                <a href="https://x.com/">Twitter</a>
              </div>
              <div className="flex flex-row gap-3 items-center">
                <LinkedinIcon />
                <a href="https://www.linkedin.com/">Linkedin</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="lg:flex lg:justify-end lg:mr-37">
        <div className="flex flex-col gap-4 lg:items-start items-center text-center justify-center mt-10  ">
          <h2 className="text-[16px] text-[#2a2a2a] font-poppins py-2  font-bold">
            Subscribe To Our Newsletter
          </h2>
          <form
            onSubmit={handleSubmit}
            className="w-full flex lg:w-130 flex-col font-poppins  lg:flex-row lg:items-center gap-2"
          >
            <Input
              label="Type your email..."
              value={form.title}
              onChange={(e) => setForm({ title: e.target.value })}
              submitText="Submit"
              icon={<Arrow />}
              required
              onSubmit={() => router.push("/")}
            />
          </form>
        </div>
      </div>

      <div className="flex flex-col items-center text-center mt-10 lg:flex-row lg:justify-center lg:gap-160 lg:text-left  lg:items-center">
        <div>
          <p className="text-[#7a7a7a] font-poppins">
            Copyright © 2022 Designer Co., Ltd. All Rights Reserved.
          </p>
          <p className="text-[#7a7a7a] mt-2  lg:mt-2 font-poppins">
            Design:{" "}
            <a
              href="https://templatemo.com/"
              className="text-[#ff555b] font-poppins"
            >
              TemplateMo
            </a>
          </p>
        </div>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-[#ff555b] cursor-pointer mb-5 lg:text-[#939393] hover:text-[#ff555b] font-poppins  flex flex-row items-center gap-2 mt-4 lg:mt-0 lg:mr-10"
        >
          Go to Top <Upload />
        </button>
      </div>
    </div>
  );
}
