import React from "react";

interface BrandLogoProps {
  className?: string;
  size?: number;
  inverted?: boolean;
}

export function BrandLogo({
  className = "",
  size = 24,
  inverted = false,
}: BrandLogoProps) {
  const fill = inverted ? "#FFFFFF" : "#0A0A0C";
  const cut = inverted ? "#0A0A0C" : "#FFFFFF";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="14" fill={fill} />
      <path
        d="M16 7.5C11.3056 7.5 7.5 11.3056 7.5 16C7.5 20.6944 11.3056 24.5 16 24.5C18.88 24.5 21.425 23.0675 22.962 20.875L19.05 18.425C18.31 19.38 17.22 20 16 20C13.7909 20 12 18.2091 12 16C12 13.7909 13.7909 12 16 12C17.22 12 18.31 12.62 19.05 13.575L22.962 11.125C21.425 8.9325 18.88 7.5 16 7.5Z"
        fill={cut}
      />
      <rect x="18" y="14.2" width="12" height="3.6" rx="1.8" fill={cut} />
    </svg>
  );
}

/** Crisp minimal monochrome SVG marks for Indian rental brands in the hero carousel */
export function MakeMark({
  brand,
  active = false,
}: {
  brand: "Maruti Suzuki" | "Toyota" | "Kia";
  active?: boolean;
}) {
  if (brand === "Maruti Suzuki") {
    return (
      <svg
        width="26"
        height="26"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={active ? "text-[#1A4B9C]" : "text-[#8C8C93]"}
        aria-hidden="true"
      >
        <path
          d="M27.2 6.5L13.5 12.8L22.2 18L10.8 23.4L8.8 29.5L22.5 23.2L13.8 18L25.2 12.6L27.2 6.5Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  if (brand === "Toyota") {
    return (
      <svg
        width="30"
        height="24"
        viewBox="0 0 42 30"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={active ? "text-[#B81D24]" : "text-[#8C8C93]"}
        aria-hidden="true"
      >
        <ellipse
          cx="21"
          cy="15"
          rx="18.5"
          ry="12"
          stroke="currentColor"
          strokeWidth="2.4"
        />
        <ellipse
          cx="21"
          cy="11.5"
          rx="13.5"
          ry="5.2"
          stroke="currentColor"
          strokeWidth="2"
        />
        <ellipse
          cx="21"
          cy="15"
          rx="5.2"
          ry="11.6"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    );
  }

  return (
    <svg
      width="32"
      height="18"
      viewBox="0 0 48 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={active ? "text-[#0A0A0C]" : "text-[#8C8C93]"}
      aria-hidden="true"
    >
      <path
        d="M5 18V6H9V11.2L15.4 6H20.6L13.2 12L21 18H15.6L9 12.8V18H5Z"
        fill="currentColor"
      />
      <path d="M23.5 18V6H27.5V18H23.5Z" fill="currentColor" />
      <path
        d="M31.5 18L37 6H41L46.5 18H42.3L41.2 15.3H36.8L35.7 18H31.5ZM37.9 12.3H40.1L39 9.5L37.9 12.3Z"
        fill="currentColor"
      />
    </svg>
  );
}
