import React from "react";

function HeartProgress({ percentage }) {
  const height = 100;
  const width = 100;
  const fillAmount = height * (percentage / 100);
  const yPos = height - fillAmount;

  return (
    <svg width={width} height={height} viewBox="0 0 100 100">
      {/* Background Heart Outline */}
      <path
        d="M50 91s-36-23.2-36-52A22 22 0 0150 23a22 22 0 0136 16c0 28.8-36 52-36 52z"
        fill="none"
        stroke="#af0171"
        strokeWidth="4"
      />

      {/* Filled Heart with Clipping */}
      <defs>
        <clipPath id="heartClip">
          <path d="M50 91s-36-23.2-36-52A22 22 0 0150 23a22 22 0 0136 16c0 28.8-36 52-36 52z" />
        </clipPath>
      </defs>

      <rect
        x="0"
        y={yPos}
        width="100"
        height={fillAmount}
        fill="#af0171"
        clipPath="url(#heartClip)"
      />

      {/* Overlay Percentage */}
      <text
        x="50%"
        y="50%"
        dominantBaseline="middle"
        textAnchor="middle"
        fontSize="16"
        fill="#fff"
        fontWeight="bold"
      >
        {Math.floor(percentage)}%
      </text>
    </svg>
  );
}

export default HeartProgress;