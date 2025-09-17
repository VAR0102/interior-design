"use client";
import { useState, useRef } from "react";
import Input from "@/components/input";
import DropDown from "@/components/dropdown";
import ArrowIcon from "@/assets/icons/ArrowIcon";
import Category from "@/_mocks/CategoryItems";
import Price from "@/_mocks/PriceItems";
import Plan from "@/_mocks/PlanItems";
import { useRouter } from "next/navigation";

export default function Search() {
  const nameStyle = "mt-3 text-[16px] text-[#212529] font-extrabold";
  const router = useRouter();
  const formRef = useRef<HTMLFormElement>(null);

  const [form, setForm] = useState({
    title: "",
    category: "",
    price: "",
    plan: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const isValid = Object.values(form).every((val) => val.trim() !== "");
    if (!isValid) {
      formRef.current?.reportValidity();
      setIsSubmitting(false);
      return;
    }

    router.push("/");
  };

  return (
    <div>
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="flex flex-col lg:flex-row lg:flex-wrap  border  border-[#eeeeee] lg:items-end h-auto gap-8 lg:gap-x-11 p-6  md:p-8 rounded-xl shadow-xl"
      >
        <div className="flex flex-col gap-4 font-poppins    lg:w-[220px]">
          <span className={nameStyle}>Search Work by Title</span>
          <div className="lg:w-full w-[100%]  border rounded-md border-[#eeeeee]">
            <Input
              label="Type any work title..."
              value={form.title}
              onChange={(e) => handleChange("title", e.target.value)}
              required
            />
          </div>
        </div>

        <div className="flex flex-col gap-4 w-full font-poppins lg:w-[220px]">
          <span className={nameStyle}>Choose Category</span>
          <DropDown
            label="Choose category"
            options={Category}
            icon={<ArrowIcon />}
            value={form.category}
            onChange={(value: string) => handleChange("category", value)}
            required
          />
        </div>

        <div className="flex flex-col gap-4 font-poppins  lg:w-[220px]">
          <span className={nameStyle}>Price Range</span>
          <DropDown
            label="Choose price"
            options={Price}
            icon={<ArrowIcon />}
            value={form.price}
            onChange={(value: string) => handleChange("price", value)}
            required
          />
        </div>

        <div className="flex flex-col gap-4 font-poppins  lg:w-[220px]">
          <span className={nameStyle}>Pick a Plan</span>
          <DropDown
            label="Choose plan"
            options={Plan}
            icon={<ArrowIcon />}
            value={form.plan}
            onChange={(value: string) => handleChange("plan", value)}
            required
          />
        </div>

        <div className="w-full  flex justify-center lg:mt-4">
          <button
            type="submit"
            className={`flex rounded-[7px] py-2 justify-center w-[100%]    font-poppins  lg:w-full lg:mr-5 cursor-pointer hover:bg-black text-white transition-colors duration-500
          ${isSubmitting ? "bg-black" : "bg-[#ff555b] "}`}
          >
            Search Now
          </button>
        </div>
      </form>
    </div>
  );
}
