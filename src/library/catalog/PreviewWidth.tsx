"use client";

import {
  createContext,
  type ReactNode,
  useContext,
  useMemo,
  useState,
} from "react";

type PreviewWidth = { width: number; setWidth: (width: number) => void };

const PreviewWidthContext = createContext<PreviewWidth | null>(null);

/** Shares one width between all previews on a page and the toolbar. */
export function PreviewWidthProvider({ children }: { children: ReactNode }) {
  const [width, setWidth] = useState(1280);
  const value = useMemo(() => ({ width, setWidth }), [width]);

  return (
    <PreviewWidthContext.Provider value={value}>
      {children}
    </PreviewWidthContext.Provider>
  );
}

export function usePreviewWidth() {
  const context = useContext(PreviewWidthContext);
  if (!context) throw new Error("PreviewWidthProvider is missing");
  return context;
}
