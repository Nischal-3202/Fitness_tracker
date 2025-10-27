import React from "react";

function ThunderboltProgress({ level }) {
  const fillPercent = {
    High: 100,
    Moderate: 60,
    Low: 30
  }[level] || 0;

  return (
    <svg width="60" height="160" viewBox="0 0 60 160">
  <defs>
    <clipPath id="boltClip">
      <path d="M20 0 L40 0 L30 40 L50 40 L10 100 L25 50 L5 50 Z" />
    </clipPath>
  </defs>

  {/* Background Bolt */}
  <path d="M20 0 L40 0 L30 40 L50 40 L10 100 L25 50 L5 50 Z" fill="#555" />

  {/* Filled Portion */}
  <rect
    x="0"
    y={100 - fillPercent}
    width="60"
    height={fillPercent}
    fill="#FFD700"
    clipPath="url(#boltClip)"
  />

  {/* Energy Level Text (moved down and bolder) */}
  <text
    x="30"
    y="135"     // was 120 — moved lower
    textAnchor="middle"
    fontSize="14"
    fill="#fff"
    fontWeight="bold"
  >
    {level}
  </text>
</svg>
  );
}

export default ThunderboltProgress;