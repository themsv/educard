import { useCallback } from "react";
import { Card } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import { useQueryClient } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { ColumnDef } from "@tanstack/react-table";
import useDeleteClass from "api/useDeleteClass";
import useGetAllClasses from "api/useGetAllClasses";
import { ClassInfo } from "types/class";
import CustomTable from "ui-core/custom-table";
import { CustomTableActions } from "ui-core/custom-table-actions";
import { queryKeys } from "const/query-keys";

export const Route = createFileRoute("/(app)/admin/class/")({
  component: FeatureAllClasses,
});

function FeatureAllClasses() {
  const queryClient = useQueryClient();
  const { data, isPending } = useGetAllClasses();
  const { mutateAsync: deleteClass } = useDeleteClass();

  const handleDelete = useCallback(
    async (_c: ClassInfo) => {
      await deleteClass(_c.uuid, {
        onSuccess() {
          queryClient.invalidateQueries({
            queryKey: queryKeys.class.root(_c.organization_id),
          });
          notifications.show({
            color: "green",
            title: "Success",
            message: `Class ${_c.class_name}, associated sections are deleted`,
          });
        },
      });
    },
    [deleteClass, queryClient],
  );

  const columns: ColumnDef<ClassInfo>[] = [
    {
      accessorKey: "class_name",
      header: "Class Name",
    },
    {
      accessorKey: "class_teacher_name",
      header: "Class Teacher Name",
    },
    {
      accessorKey: "total_student_count",
      header: "Total Students",
    },
    {
      accessorKey: "status",
      header: "Status",
    },
    {
      accessorKey: "info",
      header: "Info",
    },
    {
      accessorKey: "sections",
      header: "Sections",
      cell: ({ row }) => {
        const sections = row.original.sections;
        return (
          <>
            {sections.map((section) => (
              <div key={section.uuid}>
                {section.section_name} ({section.status})
              </div>
            ))}
          </>
        );
      },
    },
    {
      accessorKey: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <CustomTableActions
          view={{
            to: "/admin/class/$classId",
            params: { classId: row.original.uuid },
          }}
          update={{
            to: "/admin/class/$classId/update",
            params: { classId: row.original.uuid },
          }}
          onDelete={() => handleDelete(row.original)}
        />
      ),
    },
  ];
  return (
    <Card withBorder shadow="md" radius="md">
      <CustomTable
        tableData={data ?? []}
        isLoading={isPending}
        count={data?.length ?? 0}
        columns={columns}
        onClickNavigateTo="/admin/class/create"
      />
    </Card>
  );
}
