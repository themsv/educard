import { ReactNode } from "react";
import { Anchor, AnchorProps } from "@mantine/core";
import { Link, LinkProps } from "@tanstack/react-router";

type RouterAnchorProps = AnchorProps & {
  to: LinkProps["to"];
  children: ReactNode;
};

export function CustomAnchor({ children, ...props }: RouterAnchorProps) {
  return (
    <Anchor component={Link} {...props} inherit>
      {children}
    </Anchor>
  );
}
