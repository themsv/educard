import { NavLink, Stack } from "@mantine/core";
import { Link } from "@tanstack/react-router";
import {
  IconUsers,
  IconSchool,
  IconClipboardList,
  IconUserScreen,
} from "@tabler/icons-react";

const navLinks = [
  {
    path: "/admin/teacher",
    title: "Teachers",
    icon: IconUserScreen,
  },
  {
    path: "/admin/class",
    title: "Classes",
    icon: IconSchool,
  },
  {
    path: "/admin/student",
    title: "Students",
    icon: IconUsers,
  },
  {
    path: "/admin/exam",
    title: "Exams",
    icon: IconClipboardList,
  },
];

export function AppNav() {
  return (
    <Stack py="md">
      {navLinks.map((item) => (
        <NavLink
          key={item.path}
          component={Link}
          to={item.path}
          label={item.title}
          leftSection={<item.icon size={24} />}
        />
      ))}
    </Stack>
  );
}
