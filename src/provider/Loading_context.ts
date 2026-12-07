import { createContext, useContext } from "react";
import type { PortfolioData } from "../types/portfolio";
import type { ServiceItem } from "../lib/getService";

export type ProviderConfig = {
  isLoading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
  user: PortfolioData | null;
  services: ServiceItem[];
};
export const LoadingProviderContext = createContext<ProviderConfig | null>(null);

export function useLoading() {
  const context = useContext(LoadingProviderContext);
  if (!context) {
    throw new Error("useLoading must be used within a LoadingProvider");
  }
  return context;
}
