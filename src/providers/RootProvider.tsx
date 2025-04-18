import { PropsWithChildren } from "react";

import ApiProvider from "./ApiProvider";
import StylesProvider from "./StylesProvider";
import AuthProvider from "./AuthProvider";

function RootProvider({ children }: Readonly<PropsWithChildren>) {
  return (
    <StylesProvider>
      <ApiProvider>
        <AuthProvider>{children}</AuthProvider>
      </ApiProvider>
    </StylesProvider>
  );
}
export default RootProvider;
