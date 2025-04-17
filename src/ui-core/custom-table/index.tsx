import { useState } from "react";
import {
  Button,
  Card,
  Center,
  Group,
  Table as MTable,
  NativeSelect,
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
import { useNavigate } from "@tanstack/react-router";
import { IconSearch } from "@tabler/icons-react";

import CellLoader from "./cell-loader";

interface CustomTableProps extends TableProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  columns: ColumnDef<any, any>[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  tableData: any[];
  isLoading: boolean;
  count: number;
  onClickNavigateTo: string;
}

function CustomTable(props: CustomTableProps) {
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
    <Stack>
      <Group justify="space-between">
        <TextInput
          value={globalFilter}
          onChange={(e) => setGlobalFilter(e.target.value)}
          placeholder="Search"
          w={320}
          rightSection={<IconSearch />}
        />
        {onClickNavigateTo && (
          <Button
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
      <Card withBorder>
        <MTable>
          <MTable.Thead>
            {tableInstance.getHeaderGroups().map((headerGroup) => (
              <MTable.Tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <MTable.Th key={header.id}>
                    <>
                      <Text fw="600">
                        {flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                      </Text>
                    </>
                  </MTable.Th>
                ))}
              </MTable.Tr>
            ))}
          </MTable.Thead>

          <MTable.Tbody>
            {tableInstance.getRowModel().rows.map((row) => (
              <MTable.Tr key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <MTable.Td key={cell.id}>
                    {isLoading ? (
                      <CellLoader />
                    ) : (
                      flexRender(cell.column.columnDef.cell, cell.getContext())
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
      </Card>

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
  );
}

export default CustomTable;
