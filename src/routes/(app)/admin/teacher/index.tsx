import { useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ColumnDef } from "@tanstack/react-table";
import { Card } from "@mantine/core";
import { IconEye } from "@tabler/icons-react";

import useGetAllTeachers from "api/useGetAllTeachers";
import { TeacherBase } from "types/teacher";
import CustomTable from "ui-core/custom-table";

export const Route = createFileRoute("/(app)/admin/teacher/")({
  component: FeatureAllTeachers,
});

function FeatureAllTeachers() {
  const { data, isPending } = useGetAllTeachers();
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
        accessorKey: "view",
        header: "View",
        cell: (info) => (
          <Link
            to={`/admin/teacher/$teacherId`}
            params={{ teacherId: info.row.original.uuid }}
          >
            <IconEye />
          </Link>
        ),
      },
    ],
    [],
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
