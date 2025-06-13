import { useCallback, useMemo } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { ColumnDef } from "@tanstack/react-table";
import { Card } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { z } from "zod";

import {
  useGetAllStudents,
  useDeleteStudent,
  useGetStudentsBySection,
} from "api/student";
import useAuth from "utils/useAuth";
import { CustomTableActions } from "ui-core/custom-table-actions";
import CustomTable from "ui-core/custom-table";
import { StudentBasicInfo } from "types/student";
import { queryKeys } from "const/query-keys";

export const Route = createFileRoute("/(app)/admin/student/")({
  component: FeatureAllStudents,
  validateSearch: z.object({
    classId: z.string().optional(),
    sectionId: z.string().optional(),
  }),
});

function FeatureAllStudents() {
  const { data: allStudents, isPending: pendingAllStudents } =
    useGetAllStudents();
  const { user } = useAuth();
  const orgId = user?.organization ?? "";
  const { classId = "", sectionId = "" } = Route.useSearch();
  const hasFilters = Boolean(classId && sectionId);
  const { data: filteredStudents, isPending: pendingFilteredStudent } =
    useGetStudentsBySection(classId, sectionId);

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

  const data = hasFilters ? filteredStudents : allStudents;

  return (
    <Card withBorder shadow="md" radius="md">
      <CustomTable
        tableData={data ?? []}
        isLoading={hasFilters ? pendingFilteredStudent : pendingAllStudents}
        count={data?.length ?? 0}
        columns={columns}
        onClickNavigateTo="/admin/student/create"
      />
    </Card>
  );
}
