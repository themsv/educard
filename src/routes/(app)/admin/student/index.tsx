import { useCallback, useMemo } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { ColumnDef } from "@tanstack/react-table";
import { Card } from "@mantine/core";
import { notifications } from "@mantine/notifications";

import useGetAllStudents from "api/useGetAllStudents";
import useDeleteStudent from "api/useDeleteStudent";
import { StudentBasicInfo } from "types/student";
import { CustomTableActions } from "ui-core/custom-table-actions";
import CustomTable from "ui-core/custom-table";
import { queryKeys } from "const/query-keys";
import useAuth from "utils/useAuth";

export const Route = createFileRoute("/(app)/admin/student/")({
  component: FeatureAllStudents,
});

function FeatureAllStudents() {
  const { data, isPending } = useGetAllStudents();
  const { user } = useAuth();
  const orgId = user?.organization ?? "";
  const queryClient = useQueryClient();

  const { mutateAsync: deleteStudent } = useDeleteStudent();

  const handleDelete = useCallback(
    async (student: StudentBasicInfo) => {
      await deleteStudent(student.uuid, {
        onSuccess() {
          queryClient.invalidateQueries({
            queryKey: queryKeys.student.root(orgId),
          });
          notifications.show({
            color: "green",
            title: "Success",
            message: `${student.first_name} ${student.last_name} is deleted`,
          });
        },
      });
    },
    [deleteStudent, queryClient, orgId],
  );
  const columns = useMemo<ColumnDef<StudentBasicInfo>[]>(
    () => [
      {
        accessorKey: "roll_number",
        header: "Roll Number",
      },
      {
        accessorKey: "first_name",
        header: "Full Name",
        cell: ({ row }) =>
          `${row.original.first_name} ${row.original.last_name}`,
      },
      {
        accessorKey: "user_name",
        header: "User Name",
      },
      {
        accessorKey: "class_name",
        header: "Class Name",
      },
      {
        accessorKey: "section_name",
        header: "Section Name",
      },

      {
        accessorKey: "actions",
        header: "Actions",
        cell: ({ row }) => (
          <CustomTableActions
            view={{
              to: "/admin/student/$studentId",
              params: { studentId: row.original.uuid },
            }}
            update={{
              to: "/admin/student/$studentId/update",
              params: { studentId: row.original.uuid },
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
