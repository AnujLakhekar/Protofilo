import { useEffect, useState } from "react";

export type DeviceType = "mobile" | "tablet" | "desktop";

interface DeviceState {
  device: DeviceType;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isTouch: boolean;
  width: number;
}

const MOBILE_BREAKPOINT = 768;
const TABLET_BREAKPOINT = 1024;

export function useDevice(): DeviceState {
  const getDeviceState = (): DeviceState => {
    if (typeof window === "undefined") {
      return {
        device: "desktop",
        isMobile: false,
        isTablet: false,
        isDesktop: true,
        isTouch: false,
        width: 1280,
      };
    }

    const width = window.innerWidth;
    const isMobile = width < MOBILE_BREAKPOINT;
    const isTablet = width >= MOBILE_BREAKPOINT && width < TABLET_BREAKPOINT;
    const isDesktop = width >= TABLET_BREAKPOINT;
    const isTouch =
      "ontouchstart" in window || navigator.maxTouchPoints > 0;

    return {
      device: isMobile ? "mobile" : isTablet ? "tablet" : "desktop",
      isMobile,
      isTablet,
      isDesktop,
      isTouch,
      width,
    };
  };

  const [state, setState] = useState<DeviceState>(getDeviceState);

  useEffect(() => {
    const handleResize = () => setState(getDeviceState());

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return state;
}
