"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { CmsDatabase, InsightCategory } from "@/lib/cmsTypes";
import { getDefaultCmsDatabase } from "@/data/profileData";

interface CmsContextValue {
  cmsData: CmsDatabase;
  isLoaded: boolean;
  refreshCms: () => Promise<void>;
  insightFilter: InsightCategory | "All";
  setInsightFilter: (cat: InsightCategory | "All") => void;
}

const CmsContext = createContext<CmsContextValue>({
  cmsData: getDefaultCmsDatabase(),
  isLoaded: false,
  refreshCms: async () => {},
  insightFilter: "All",
  setInsightFilter: () => {},
});

export const CmsProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [cmsData, setCmsData] = useState<CmsDatabase>(() =>
    getDefaultCmsDatabase()
  );
  const [isLoaded, setIsLoaded] = useState(false);
  const [insightFilter, setInsightFilter] = useState<InsightCategory | "All">(
    "All"
  );

  const refreshCms = useCallback(async () => {
    try {
      const res = await fetch("/api/cms", { cache: "no-store" });
      if (res.ok) {
        const json = (await res.json()) as { ok?: boolean; data?: CmsDatabase };
        if (json.ok && json.data) {
          setCmsData(json.data);
        }
      }
    } catch {
      // Retain default dataset if offline
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    refreshCms();
  }, [refreshCms]);

  return (
    <CmsContext.Provider
      value={{
        cmsData,
        isLoaded,
        refreshCms,
        insightFilter,
        setInsightFilter,
      }}
    >
      {children}
    </CmsContext.Provider>
  );
};

export function useCmsData() {
  return useContext(CmsContext);
}
