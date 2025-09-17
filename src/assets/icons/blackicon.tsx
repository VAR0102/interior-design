const BlackWhiteIcon = ({
  width = 62,
  height = 62,
}: {
  width?: number | string;
  height?: number | string;
}) => {
  return (
    <svg
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      x="0px"
      y="0px"
      viewBox="0 0 256 256"
      enableBackground="new 0 0 256 256"
    >
      <g>
        {" "}
        <path
          fill="#f7f6f6"
          d="M238.6,94.8h-77.4V17.4c0-4.1-3.3-7.4-7.4-7.4H17.4c-4.1,0-7.4,3.3-7.4,7.4v136.5c0,4.1,3.3,7.4,7.4,7.4 h77.4v77.4c0,4.1,3.3,7.4,7.4,7.4h136.4c4.1,0,7.4-3.3,7.4-7.4V102.2C246,98.1,242.7,94.8,238.6,94.8z M238.6,238.6H102.2V102.2 l51.6,0l0.1,0h84.8L238.6,238.6z"
        />
      </g>
    </svg>
  );
};

export default BlackWhiteIcon;
