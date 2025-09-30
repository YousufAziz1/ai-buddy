"use client";
import React from "react";
import { Accessories, Color, Face, Shape } from "@/lib/types";

const colorMap: Record<Color, string> = {
  blue: "#3B82F6",
  pink: "#EC4899",
  green: "#22C55E",
};

export function CharacterSVG({
  shape,
  color,
  face,
  accessories,
  mood,
  skill,
  size = 200,
}: {
  shape: Shape;
  color: Color;
  face: Face;
  accessories?: Accessories;
  mood?: string;
  skill?: string;
  size?: number;
}) {
  const fill = colorMap[color];
  const center = size / 2;
  const eyeOffset = size * 0.18;
  const eyeY = center - size * 0.08;

  const renderShape = () => {
    switch (shape) {
      case "circle":
        return <circle cx={center} cy={center} r={size * 0.35} fill={fill} />;
      case "square":
        return (
          <rect
            x={center - size * 0.35}
            y={center - size * 0.35}
            width={size * 0.7}
            height={size * 0.7}
            rx={12}
            fill={fill}
          />
        );
      case "blob":
        return (
          <path
            d={`M ${center - 60} ${center}
                C ${center - 80} ${center - 70}, ${center + 20} ${center - 80}, ${center + 40} ${center - 20}
                C ${center + 70} ${center + 40}, ${center} ${center + 70}, ${center - 40} ${center + 20}
                C ${center - 70} ${center - 10}, ${center - 40} ${center + 10}, ${center - 60} ${center}`}
            fill={fill}
          />
        );
    }
  };

  const renderFace = () => {
    const eyes = (
      <g>
        <circle cx={center - eyeOffset} cy={eyeY} r={5} fill="#111827" />
        <circle cx={center + eyeOffset} cy={eyeY} r={5} fill="#111827" />
      </g>
    );

    let mouth: React.ReactNode;
    if (face === "happy") {
      mouth = (
        <path
          d={`M ${center - 25} ${center + 15} Q ${center} ${center + 40} ${center + 25} ${center + 15}`}
          stroke="#111827"
          strokeWidth={4}
          fill="none"
          strokeLinecap="round"
        />
      );
    } else if (face === "sad") {
      mouth = (
        <path
          d={`M ${center - 25} ${center + 35} Q ${center} ${center + 10} ${center + 25} ${center + 35}`}
          stroke="#111827"
          strokeWidth={4}
          fill="none"
          strokeLinecap="round"
        />
      );
    } else {
      // surprised
      mouth = <circle cx={center} cy={center + 20} r={8} fill="#111827" />;
    }

    return (
      <g>
        {eyes}
        {mouth}
      </g>
    );
  };

  const renderAccessories = () => {
    const items: React.ReactNode[] = [];
    if (accessories?.hat) {
      items.push(
        <polygon
          key="hat"
          points={`${center - 35},${center - 35} ${center + 35},${center - 35} ${center},${center - 75}`}
          fill="#111827"
        />
      );
    }
    if (accessories?.glasses) {
      items.push(
        <g key="glasses" stroke="#111827" strokeWidth={3} fill="none">
          <circle cx={center - eyeOffset} cy={eyeY} r={12} />
          <circle cx={center + eyeOffset} cy={eyeY} r={12} />
          <line x1={center - eyeOffset + 12} y1={eyeY} x2={center + eyeOffset - 12} y2={eyeY} />
        </g>
      );
    }
    return <>{items}</>;
  };

  return (
    <div className="flex flex-col items-center">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {renderShape()}
        {renderFace()}
        {renderAccessories()}
      </svg>
      {(mood || skill) && (
        <div className="mt-2 text-sm text-gray-700">
          {mood && <span className="mr-2">Mood: {mood}</span>}
          {skill && <span>Skill: {skill}</span>}
        </div>
      )}
    </div>
  );
}
