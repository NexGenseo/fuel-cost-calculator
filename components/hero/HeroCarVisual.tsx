"use client";

import * as React from "react";

export function HeroCarVisual() {
  const [tilt, setTilt] = React.useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = React.useState(false);

  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Number((-ny * 10).toFixed(2)),
      y: Number((nx * 10).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="flex aspect-[3/2] w-full items-center justify-center bg-[#ffffff] p-4"
    >
      <div
        style={{
          transform: reducedMotion
            ? undefined
            : `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: "transform 180ms ease-out",
        }}
        className="w-full"
      >
        <svg
          viewBox="0 0 600 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Isometric 3D-style illustration of an unbranded silver-white compact hatchback car"
          className="h-auto w-full select-none"
        >
          <ellipse cx="305" cy="316" rx="205" ry="30" fill="#14152b" fillOpacity="0.10" />
          <ellipse cx="300" cy="312" rx="175" ry="20" fill="#14152b" fillOpacity="0.14" />
          <path
            d="M80 285 L300 355 L520 285"
            stroke="#e2e2f2"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M118 240 L126 206 L176 190 L248 142 L380 132 L456 178 L486 198 L492 238 L466 258 L148 264 Z"
            fill="#f4f5fc"
            stroke="#c8cbe4"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M118 240 L126 206 L176 190 L264 214 L252 262 L148 264 Z"
            fill="#ffffff"
            stroke="#c8cbe4"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M264 214 L486 198 L492 238 L466 258 L252 262 Z"
            fill="#e8e8f6"
            stroke="#c8cbe4"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M248 142 L380 132 L426 174 L296 184 Z"
            fill="#ffffff"
            stroke="#c8cbe4"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M176 190 L248 142 L296 184 L264 214 Z"
            fill="#20233f"
            stroke="#14152b"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M204 185 L252 152 L272 172 L226 200 Z"
            fill="#ffffff"
            fillOpacity="0.14"
          />
          <path
            d="M296 184 L426 174 L456 178 L442 204 L286 212 Z"
            fill="#181a30"
            stroke="#14152b"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <line x1="364" y1="178" x2="360" y2="208" stroke="#c8cbe4" strokeWidth="4" />
          <path
            d="M276 238 L468 228"
            stroke="#6c3bf4"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M428 230 L468 228"
            stroke="#2fbf71"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M132 236 L192 246 L190 258 L134 250 Z"
            fill="#181a30"
            stroke="#14152b"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M126 218 L168 226 L162 234 L124 226 Z"
            fill="#ffffff"
            stroke="#6c3bf4"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M222 224 L256 226 L252 234 L218 232 Z"
            fill="#ffffff"
            stroke="#6c3bf4"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M278 198 L296 196 L298 206 L280 208 Z"
            fill="#ffffff"
            stroke="#6c3bf4"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <g transform="translate(292, 260)">
            <ellipse cx="0" cy="0" rx="34" ry="38" fill="#14152b" />
            <ellipse cx="4" cy="0" rx="30" ry="34" fill="#20233f" stroke="#14152b" strokeWidth="2" />
            <ellipse cx="5" cy="0" rx="19" ry="22" fill="#e8e8f6" stroke="#c8cbe4" strokeWidth="2" />
            <ellipse cx="6" cy="0" rx="7" ry="8" fill="#6c3bf4" />
            <line x1="6" y1="-18" x2="6" y2="18" stroke="#62668a" strokeWidth="2" />
            <line x1="-10" y1="0" x2="22" y2="0" stroke="#62668a" strokeWidth="2" />
          </g>
          <g transform="translate(442, 248)">
            <ellipse cx="0" cy="0" rx="30" ry="34" fill="#14152b" />
            <ellipse cx="3" cy="0" rx="26" ry="30" fill="#20233f" stroke="#14152b" strokeWidth="2" />
            <ellipse cx="4" cy="0" rx="16" ry="19" fill="#e8e8f6" stroke="#c8cbe4" strokeWidth="2" />
            <ellipse cx="5" cy="0" rx="6" ry="7" fill="#2fbf71" />
            <line x1="5" y1="-15" x2="5" y2="15" stroke="#62668a" strokeWidth="2" />
            <line x1="-9" y1="0" x2="19" y2="0" stroke="#62668a" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}
