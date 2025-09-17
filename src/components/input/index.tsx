"use client";
import { useRouter } from "next/navigation";
import React, { type ReactNode, useState } from "react";

interface InputProps {
  label?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
  icon?: ReactNode;
  submitText?: string;
  required?: boolean;
  onSubmit?: () => void;
}

const Input = ({
  label = "Type here...",
  value,
  onChange,
  disabled = false,
  icon,
  submitText = "",
  required = false,
  onSubmit,
}: InputProps) => {
  const [clicked, setClicked] = useState(false);
  const router = useRouter();

  const handleClick = () => {
    if (required && !value.trim()) {
      const inputEl = document.getElementById(label) as HTMLInputElement;
      inputEl?.reportValidity();
      return;
    }
    setClicked(true);
    setTimeout(() => {
      onSubmit?.();
      router.push("/");
    }, 200);
  };

  return (
    <div className="relative w-full">
      <input
        id={label}
        disabled={disabled}
        value={value}
        onChange={onChange}
        placeholder={label}
        required={required}
        className="w-full px-3 py-2   outline-none focus:rounded-[5px]  focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="button"
        onClick={handleClick}
        disabled={disabled}
        className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1 text-black "
      >
        {submitText && (
          <span
            className={` cursor-pointer hover:text-[#ff555b]  flex flex-row items-center text-center gap-3 ${
              clicked ? "text-[#ff555b]" : "text-[#7a7a7a]"
            }`}
          >
            {submitText}
            {icon && icon}
          </span>
        )}
      </button>
    </div>
  );
};

export default Input;
