const MapIcon = ({
  width = 20,
  height = 20,
}: {
  width?: string | number;
  height?: string | number;
}) => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 17 16"
    >
      <g stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
        <g fill="#7a7a7a">
          <path d="M11.035,11.581 L15.997,12.875 L15.997,1.415 L11.035,0.062 L11.035,11.581 Z"></path>
          <path d="M6.021,12.965 L9.943,11.581 L9.943,0.062 L6.021,1.879 L6.021,12.965 Z"></path>
          <path d="M0.042,11.118 L4.992,12.965 L4.992,1.879 L0.042,0.031 L0.042,11.118 Z"></path>
        </g>
      </g>
    </svg>
  );
};
export default MapIcon;
