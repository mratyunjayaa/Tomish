import React, { memo } from "react";
import Lightfall from "./Lightfall";

// Consistent Toimish brand color tokens
const TOIMISH_LIGHTFALL_COLORS = ['#b9d7ea', '#4381b0', '#0a61af', '#93c5fd'];
const TOIMISH_BG_COLOR = "#0a61af";

function Lightfallbg() {
  return (
    <Lightfall
      colors={TOIMISH_LIGHTFALL_COLORS}
      backgroundColor={TOIMISH_BG_COLOR}
      speed={1.2}
      streakCount={1}
      streakWidth={1.4}
      streakLength={1}
      glow={1}
      density={0.7}
      twinkle={0.8}
      zoom={1.2}
      backgroundGlow={0.35}
      opacity={1}
      mouseInteraction={true}
      mouseStrength={0.4}
      mouseRadius={0.8}
    />
  );
}

export default memo(Lightfallbg);