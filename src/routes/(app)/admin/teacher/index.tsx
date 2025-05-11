import { useCallback, useMemo } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ColumnDef } from "@tanstack/react-table";
import { useQueryClient } from "@tanstack/react-query";
import { Card } from "@mantine/core";
import { notifications } from "@mantine/notifications";

import useGetAllTeachers from "api/teacher/useGetAllTeachers";
import useDeleteTeacher from "api/teacher/useDeleteTeacher";
import CustomTable from "ui-core/custom-table";
import { CustomTableActions } from "ui-core/custom-table-actions";
import { queryKeys } from "const/query-keys";
import { TeacherDetail } from "types/teacher";

export const Route = createFileRoute("/(app)/admin/teacher/")({
  component: FeatureAllTeachers,
});

function FeatureAllTeachers() {
  const queryClient = useQueryClient();
  const { data, isPending } = useGetAllTeachers();
  const { mutateAsync: deleteTeacher } = useDeleteTeacher();

  const handleDelete = useCallback(
    async (teacher: TeacherDetail) => {
      await deleteTeacher(teacher.user.uuid, {
        onSuccess() {
          queryClient.invalidateQueries({
            queryKey: queryKeys.teacher.root(teacher.organization_id),
          });
          notifications.show({
            color: "green",
            title: "Success",
            message: `${teacher.user.email} is deleted`,
          });
        },
      });
    },
    [deleteTeacher, queryClient],
  );
  const columns = useMemo<ColumnDef<TeacherDetail>[]>(
    () => [
      {
        accessorKey: "employee.employee_id",
        header: "Employee ID",
      },
      {
        accessorKey: "user.first_name",
        header: "Full Name",
        cell: ({ row }) =>
          `${row.original.user.first_name} ${row.original.user.last_name}`,
      },
      {
        accessorKey: "user.email",
        header: "Email",
      },
      {
        accessorKey: "employee.specialization",
        header: "Specialization",
      },
      {
        accessorKey: "user.status",
        header: "Status",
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
