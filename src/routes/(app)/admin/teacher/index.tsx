import { useCallback, useMemo } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ColumnDef } from "@tanstack/react-table";
import { useQueryClient } from "@tanstack/react-query";
import { Card } from "@mantine/core";
import { notifications } from "@mantine/notifications";

import useGetAllTeachers from "api/useGetAllTeachers";
import useDeleteTeacher from "api/useDeleteTeacher";
import { TeacherBase } from "types/teacher";
import CustomTable from "ui-core/custom-table";
import { CustomTableActions } from "ui-core/custom-table-actions";
import { queryKeys } from "const/query-keys";

export const Route = createFileRoute("/(app)/admin/teacher/")({
  component: FeatureAllTeachers,
});

function FeatureAllTeachers() {
  const queryClient = useQueryClient();
  const { data, isPending } = useGetAllTeachers();
  const { mutateAsync: deleteTeacher } = useDeleteTeacher();

  const handleDelete = useCallback(
    async (teacher: TeacherBase) => {
      await deleteTeacher(teacher.uuid, {
        onSuccess() {
          queryClient.invalidateQueries({
            queryKey: queryKeys.teacher.root(teacher.organization_id),
          });
          notifications.show({
            color: "green",
            title: "Success",
            message: `${teacher.email} is deleted`,
          });
        },
      });
    },
    [deleteTeacher, queryClient],
  );
  const columns = useMemo<ColumnDef<TeacherBase>[]>(
    () => [
      {
        accessorKey: "uuid",
        cell: (info) => info.getValue(),
        header: "uuid",
      },
      {
        accessorKey: "employee_id",
        cell: (info) => info.getValue(),
        header: "employee_id",
      },
      {
        accessorKey: "specialization",
        cell: (info) => info.getValue(),
        header: "specialization",
      },
      {
        accessorKey: "organization_id",
        cell: (info) => info.getValue(),
        header: "organization_id",
      },
      {
        accessorKey: "user_name",
        cell: (info) => info.getValue(),
        header: "user_name",
      },
      {
        accessorKey: "email",
        cell: (info) => info.getValue(),
        header: "email",
      },
      {
        accessorKey: "actions",
        header: "Actions",
        cell: ({ row }) => (
          <CustomTableActions
            view={{
              to: "/admin/teacher/$teacherId",
              params: { teacherId: row.original.uuid },
            }}
            update={{
              to: "/admin/teacher/$teacherId/update",
              params: { teacherId: row.original.uuid },
            }}
            onDelete={() => handleDelete(row.original)}
          />
        ),
      },
    ],
    [handleDelete],
  );

  return (
    <Card withBorder shadow="md" radius="md">
      <CustomTable
        tableData={data ?? []}
        isLoading={isPending}
        count={data?.length ?? 0}
        columns={columns}
        onClickNavigateTo="/admin/teacher/create"
      />
    </Card>
  );
}
