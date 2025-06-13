import { PropsWithChildren } from "react";
import {
  createTheme,
  MantineColorsTuple,
  MantineProvider,
} from "@mantine/core";
import { ModalsProvider } from "@mantine/modals";
import { Notifications } from "@mantine/notifications";
import { IconCalendarTime } from "@tabler/icons-react";

// All packages except `@mantine/hooks` require styles imports
import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "@mantine/carousel/styles.css";
import "@mantine/dates/styles.css";

const CUSTOM_COLOR = "armygreen";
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
  primaryColor: CUSTOM_COLOR,
  primaryShade: 7,
  defaultRadius: "md",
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
        color: CUSTOM_COLOR,
      },
    },
    Title: {
      styles: {
        root: {
          color: CUSTOM_COLOR,
        },
      },
    },
    Select: {
      defaultProps: {
        allowDeselect: false,
        chevronColor: CUSTOM_COLOR,
      },
    },
    DateInput: {
      defaultProps: {
        valueFormat: "YYYY-MM-DD",
        leftSection: <IconCalendarTime size={18} />,
        clearable: true,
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
