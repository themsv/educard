import { Badge, BadgeProps } from "@mantine/core";

import { STATUS_COLOR_MAP } from "./badge-map";

interface CustomBadgeProps extends BadgeProps {
  label: string;
  status: string;
}

function CustomBadge(props: Readonly<CustomBadgeProps>) {
  const { label, status } = props;
  const color = STATUS_COLOR_MAP.get(status);
  return (
    <Badge
      style={{
        backgroundColor: color?.background,
        color: color?.text,
      }}
    >
      {label}
    </Badge>
  );
}

export default CustomBadge;
