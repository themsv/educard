import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { queryKeys } from "const/query-keys";

export interface MasterSubject {
  id: number;
  subject_name: string;
  name: string;
  subject_short_name: string;
}

async function getMasterSubjects() {
  const response = await axios.get<MasterSubject[]>("/masters/subjects/");
  return response.data;
}

export function useGetMasterSubjects() {
  return useQuery({
    queryKey: queryKeys.static.subjects(),
    queryFn: getMasterSubjects,
  });
}
