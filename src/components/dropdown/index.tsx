"use client";
import React, { type ReactNode } from "react";

interface DropDownProps {
  label?: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  icon?: ReactNode;
  required?: boolean;
}

const DropDown = ({
  label = "Choose category",
  options,
  value,
  onChange,
  disabled = false,
  icon,
  required = false,
}: DropDownProps) => {
  return (
    <div className="">
      <div className="relative w-full">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          required={required}
          className={`w-full py-2 rounded-[7px] border border-[#eeeeee] px-3 text-[#212529] text-[14px] cursor-pointer appearance-none
          `}
        >
          <option value="">{label}</option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {icon && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2">
            {icon}
          </span>
        )}
      </div>
    </div>
  );
};

export default DropDown;
