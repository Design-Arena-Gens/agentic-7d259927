/* eslint-disable no-use-before-define */
"use client";

import createCache from "@emotion/cache";
import { CacheProvider } from "@emotion/react";
import CssBaseline from "@mui/material/CssBaseline";
import { Experimental_CssVarsProvider as CssVarsProvider } from "@mui/material/styles";
import { ReactNode } from "react";
import { theme } from "../theme";

const createEmotionCache = () => {
  return createCache({ key: "css", prepend: true });
};

let clientSideEmotionCache: ReturnType<typeof createEmotionCache> | null = null;

export default function ThemeRegistry({ children }: { children: ReactNode }) {
  const cache = clientSideEmotionCache ?? createEmotionCache();
  if (typeof window !== "undefined") {
    clientSideEmotionCache = cache;
  }

  return (
    <CacheProvider value={cache}>
      <CssVarsProvider theme={theme}>
        <CssBaseline />
        {children}
      </CssVarsProvider>
    </CacheProvider>
  );
}
