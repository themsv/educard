import { PropsWithChildren } from "react";
import {
  createTheme,
  MantineColorsTuple,
  MantineProvider,
} from "@mantine/core";
import { ModalsProvider } from "@mantine/modals";
import { Notifications } from "@mantine/notifications";
// All packages except `@mantine/hooks` require styles imports
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "@mantine/carousel/styles.css";

const armygreen: MantineColorsTuple = [
  "#f9fcee",
  "#f3f6dd",
  "#e5edb4",
  "#d6e488",
  "#cadc64",
  "#c2d74d",
  "#bed541",
  "#a7bc33",
  "#94a72b",
  "#7e901d",
];

const theme = createTheme({
  /** Theme override here */
  colors: {
    armygreen,
  },
  primaryColor: "armygreen",
  primaryShade: 7,
  defaultGradient: {
    to: "#bed541",
    from: "#7e901d",
  },
  components: {
    Loader: {
      defaultProps: {
        type: "dots", // This affects <Loader />, <Button loading />, etc.
      },
    },
    Divider: {
      defaultProps: {
        size: "md",
        color: "armygreen",
      },
    },
    Title: {
      styles: {
        root: {
          color: "armygreen",
        },
      },
    },
  },
});

function StylesProvider({ children }: Readonly<PropsWithChildren>) {
  return (
    <MantineProvider theme={theme} forceColorScheme="light">
      <Notifications />
      <ModalsProvider>{children}</ModalsProvider>
    </MantineProvider>
  );
}

export default StylesProvider;
