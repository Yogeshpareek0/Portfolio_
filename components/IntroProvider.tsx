"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import IntroLoader from "./IntroLoader";

const IntroContext = createContext({ ready: false });

/** `ready` turns true the moment the loader starts lifting, so the hero can animate in. */
export const useIntro = () => useContext(IntroContext);

export default function IntroProvider({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const onReveal = useCallback(() => setReady(true), []);

  return (
    <IntroContext.Provider value={{ ready }}>
      {children}
      <IntroLoader onReveal={onReveal} />
    </IntroContext.Provider>
  );
}
