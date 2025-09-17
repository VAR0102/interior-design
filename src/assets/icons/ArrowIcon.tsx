const ArrowIcon = ({
  width = 12,
  height = 12,
}: {
  width?: string | number;
  height?: string | number;
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 14 7"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1.375 1L6.33564 5.40945C6.71452 5.74624 7.28548 5.74624 7.66436 5.40945L12.625 1"
        stroke="#010101"
        strokeWidth="1.11111"
        strokeLinecap="round"
      />
    </svg>
  );
};
export default ArrowIcon;
