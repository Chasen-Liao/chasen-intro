import { useVideoConfig } from "remotion";

export const useResponsive = () => {
  const { width, height, fps } = useVideoConfig();
  const isPortrait = height > width;
  const unit = Math.min(width, height) / 1080;

  return {
    width,
    height,
    fps,
    isPortrait,
    unit,
    padX: (isPortrait ? 64 : 104) * unit,
    padTop: (isPortrait ? 128 : 112) * unit,
    padBottom: (isPortrait ? 128 : 112) * unit,
  };
};
