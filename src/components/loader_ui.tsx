import { Ascii } from "ascii.rest/react";
import { coffee } from "ascii.rest/pieces";
import { useDevice } from "../hookes/useDevice";

export default function LoaderUI() {
  const { isMobile, isTablet } = useDevice();

  const scale = isMobile ? 0.55 : isTablet ? 0.8 : 1;
  const balls = isMobile ? 2 : 3;

  return (
    <div
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-50 flex h-dvh w-screen items-center justify-center overflow-hidden bg-background p-4 select-none"
    >
      <div className="flex items-center justify-center">
        <Ascii
          piece={coffee}
          options={{ balls }}
          style={{
            transform: `scale(${scale})`,
            transformOrigin: "center",
          }}
        />
      </div>
    </div>
  );
}
