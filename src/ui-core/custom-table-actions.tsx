import { useCallback } from "react";
import { ActionIcon, Button, Group, Menu, Modal, Text } from "@mantine/core";

import { LinkProps, useNavigate } from "@tanstack/react-router";
import { useDisclosure } from "@mantine/hooks";
import {
  IconDotsVertical,
  IconEdit,
  IconEye,
  IconTrash,
} from "@tabler/icons-react";

type CustomActions = Readonly<{
  view: LinkProps;
  update: LinkProps;
  onDelete: () => Promise<void>;
}>;

export function CustomTableActions({ view, update, onDelete }: CustomActions) {
  const [opened, { open, close }] = useDisclosure(false);
  const navigate = useNavigate();

  const handleDelete = useCallback(() => {
    onDelete();
    close();
  }, [close, onDelete]);
  return (
    <Menu position="bottom-end">
      <Menu.Target>
        <ActionIcon variant="transparent">
          <IconDotsVertical />
        </ActionIcon>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Item
          leftSection={<IconEye />}
          onClick={() => navigate({ ...view })}
        >
          View
        </Menu.Item>
        <Menu.Item
          leftSection={<IconEdit />}
          onClick={() => navigate({ ...update })}
        >
          Update
        </Menu.Item>
        <Menu.Item leftSection={<IconTrash />} onClick={open}>
          Delete
        </Menu.Item>
      </Menu.Dropdown>
      <Modal opened={opened} onClose={close} title="Confirm Deletion" centered>
        <Text mb="lg">
          Are you sure you want to delete? This action cannot be undone.
        </Text>
        <Group justify="flex-end">
          <Button variant="default" onClick={close}>
            Cancel
          </Button>
          <Button color="red" onClick={handleDelete}>
            Delete
          </Button>
        </Group>
      </Modal>
    </Menu>
  );
}
