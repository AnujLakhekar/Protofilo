import React, { useEffect, useState } from "react";
import { LoadingProviderContext } from "./Loading_context";
import type { PortfolioData } from "../types/portfolio";
import { getPortfolio } from "../lib/portfolioService";
import { getServices, type ServiceItem } from "../lib/getService";
import LoaderUI from "../components/loader_ui";

export function LoadingProvider({ children }: { children: React.ReactNode }) {
  const [isLoading, setLoading] = useState(true);
  const [user, setUser] = useState<PortfolioData | null>(null);
  const [services, setServices] = useState<ServiceItem[]>([]);

  useEffect(() => {
    let isMounted = true;

    const handleFetchAll = async () => {
      setLoading(true);
      try {
        const [userGet, servicesGet] = await Promise.all([
          getPortfolio(),
          getServices(),
        ]);

        if (!isMounted) return;

        if (userGet) setUser(userGet);
        if (servicesGet) setServices(servicesGet);
      } catch (e) {
        console.error(e instanceof Error ? e.message : e);
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    handleFetchAll();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <LoadingProviderContext value={{ isLoading, setLoading, user, services }}>
      {isLoading ? <LoaderUI /> : children}
    </LoadingProviderContext>
  );
}
