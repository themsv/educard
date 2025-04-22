import { useState } from "react";
import {
  Button,
  Center,
  Group,
  Table as MTable,
  NativeSelect,
  ScrollArea,
  Stack,
  TableProps,
  Text,
  TextInput,
} from "@mantine/core";
import {
  ColumnDef,
  ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { LinkProps, useNavigate } from "@tanstack/react-router";
import { IconPlus, IconSearch } from "@tabler/icons-react";

import CellLoader from "./cell-loader";

interface CustomTableProps extends TableProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  columns: ColumnDef<any, any>[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  tableData: any[];
  isLoading: boolean;
  count: number;
  onClickNavigateTo: LinkProps["to"];
}

function CustomTable(props: Readonly<CustomTableProps>) {
  const { tableData, columns, isLoading, count, onClickNavigateTo } = props;

  const navigate = useNavigate();
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);
  const [globalFilter, setGlobalFilter] = useState("");
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });
  const tableInstance = useReactTable({
    data: tableData,
    columns,
    state: {
      columnFilters,
      globalFilter,
      pagination,
    },

    onColumnFiltersChange: setColumnFilters,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(), //client side filtering
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  return (
    <ScrollArea>
      <Stack>
        <Group justify="space-between">
          <TextInput
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="Search"
            w={320}
            leftSection={<IconSearch />}
          />
          {onClickNavigateTo && (
            <Button
              leftSection={<IconPlus />}
              onClick={() =>
                navigate({
                  to: onClickNavigateTo,
                })
              }
            >
              Create
            </Button>
          )}
        </Group>

        <MTable withColumnBorders withTableBorder highlightOnHover>
          <MTable.Thead>
            {tableInstance.getHeaderGroups().map((headerGroup) => (
              <MTable.Tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <MTable.Th key={header.id}>
                    <Text fw="600">
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                    </Text>
                  </MTable.Th>
                ))}
              </MTable.Tr>
            ))}
          </MTable.Thead>

          <MTable.Tbody>
            {isLoading
              ? Array.from({ length: 7 }).map((_, rowIndex) => (
                  <MTable.Tr key={`loading-${rowIndex}`}>
                    {columns.map((_, colIndex) => (
                      <MTable.Td key={`loading-${rowIndex}-${colIndex}`}>
                        <CellLoader />
                      </MTable.Td>
                    ))}
                  </MTable.Tr>
                ))
              : tableInstance.getRowModel().rows.map((row) => (
                  <MTable.Tr key={row.id}>
                    {row.getVisibleCells().map((cell) => (
                      <MTable.Td key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </MTable.Td>
                    ))}
                  </MTable.Tr>
                ))}
          </MTable.Tbody>
        </MTable>
        {count === 0 && (
          <Center my="md">
            <Text>No Data Available</Text>
          </Center>
        )}
        {count !== 0 &&
          tableInstance.getFilteredRowModel().rows.length === 0 && (
            <Center my="md">
              <Text>{`No search Results found for "${globalFilter}"`}</Text>
            </Center>
          )}

        <Group justify="end">
          <Button
            onClick={() => tableInstance.firstPage()}
            disabled={!tableInstance.getCanPreviousPage()}
          >
            {"<<"}
          </Button>
          <Button
            onClick={() => tableInstance.previousPage()}
            disabled={!tableInstance.getCanPreviousPage()}
          >
            {"<"}
          </Button>
          <Button
            onClick={() => tableInstance.nextPage()}
            disabled={!tableInstance.getCanNextPage()}
          >
            {">"}
          </Button>
          <Button
            onClick={() => tableInstance.lastPage()}
            disabled={!tableInstance.getCanNextPage()}
          >
            {">>"}
          </Button>
          <NativeSelect
            value={tableInstance.getState().pagination.pageSize}
            onChange={(e) => {
              tableInstance.setPageSize(Number(e.target.value));
            }}
          >
            {[10, 20, 30, 40, 50].map((pageSize) => (
              <option key={pageSize} value={pageSize}>
                {pageSize}
              </option>
            ))}
          </NativeSelect>
        </Group>
      </Stack>
    </ScrollArea>
  );
}

export default CustomTable;
