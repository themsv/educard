import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { queryKeys } from "const/query-keys";

export interface MasterClass {
  id: number;
  class_name: string;
  roman_number: string;
  class_short_name: string;
}

async function getMasterClasses() {
  const response = await axios.get<MasterClass[]>("/masters/classes/");
  return response.data;
}

export function useGetMasterClasses() {
  return useQuery({
    queryKey: queryKeys.static.classes(),
    queryFn: getMasterClasses,
  });
}
