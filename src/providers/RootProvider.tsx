import { PropsWithChildren } from "react";

import { SpeedInsights } from "@vercel/speed-insights/next";
import ApiProvider from "./ApiProvider";
import StylesProvider from "./StylesProvider";
import AuthProvider from "./AuthProvider";

function RootProvider({ children }: Readonly<PropsWithChildren>) {
  return (
    <StylesProvider>
      <ApiProvider>
        <AuthProvider>
          {children}
          <SpeedInsights />
        </AuthProvider>
      </ApiProvider>
    </StylesProvider>
  );
}
export default RootProvider;
