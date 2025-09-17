"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Input from "@/components/input";

export default function ContactForm() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    surname: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: string, value: string) => {
    const newValue = value;

    if ((field === "name" || field === "surname") && /\d/.test(value)) {
      return;
    }

    setForm((prev) => ({ ...prev, [field]: newValue }));
  };

  const validate = () => {
    if (!form.name.trim()) return false;
    if (!form.surname.trim()) return false;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return false;
    if (!form.subject.trim()) return false;
    if (!form.message.trim()) return false;
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      router.push("/");
    }, 500);
  };

  return (
    <div className="max-w-md mx-auto">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 lg:grid lg:grid-cols-2 text-[13px]  font-poppins  lg:gap-x-5"
      >
        <div className=" border rounded-md border-[#eeeeee]">
          <Input
            label="First Name*"
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            required
          />
        </div>
        <div className=" border rounded-md border-[#eeeeee]">
          <Input
            label="Last Name*"
            value={form.surname}
            onChange={(e) => handleChange("surname", e.target.value)}
            required
          />
        </div>
        <div className=" border rounded-md border-[#eeeeee]">
          <Input
            label="Your Email"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
          />
        </div>
        <div className=" border rounded-md border-[#eeeeee]">
          <Input
            label="Subject*"
            value={form.subject}
            onChange={(e) => handleChange("subject", e.target.value)}
          />
        </div>
        <div className="lg:col-span-2">
          <textarea
            placeholder="Message*"
            value={form.message}
            onChange={(e) => handleChange("message", e.target.value)}
            className="border border-[#eeeeee] rounded-md px-3 py-2 w-full h-28 lg:h-40"
          />
        </div>
        <div className="lg:col-span-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-3  text-[14px] font-poppins rounded-md font-semibold transition-colors duration-300 
              bg-[#ff555b] hover:bg-black cursor-pointer text-white`}
          >
            Send Message
          </button>
        </div>
      </form>
    </div>
  );
}
