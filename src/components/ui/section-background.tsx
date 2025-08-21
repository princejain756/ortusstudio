import React from "react";
import { FlickeringGrid } from "./flickering-grid-hero";

interface SectionBackgroundProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'subtle' | 'medium' | 'prominent';
}

const SectionBackground: React.FC<SectionBackgroundProps> = ({ 
  children, 
  className = "",
  variant = 'subtle'
}) => {
  const gridConfigs = {
    subtle: {
      color: "#6D28D9",
      maxOpacity: 0.08,
      flickerChance: 0.08,
      squareSize: 6,
      gridGap: 8,
    },
    medium: {
      color: "#7C3AED", 
      maxOpacity: 0.12,
      flickerChance: 0.12,
      squareSize: 5,
      gridGap: 6,
    },
    prominent: {
      color: "#8B5CF6",
      maxOpacity: 0.18,
      flickerChance: 0.15,
      squareSize: 4,
      gridGap: 4,
    }
  };

  const config = gridConfigs[variant];

  return (
    <div className={`relative ${className}`}>
      {/* Flickering Grid Background */}
      <div className="absolute inset-0 -z-10">
        <FlickeringGrid
          className="opacity-60"
          {...config}
        />
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default SectionBackground;

