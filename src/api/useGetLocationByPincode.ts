import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { queryKeys } from "const/query-keys";

interface Location {
  City: string;
  State: string;
  Country: string;
}

async function getLocationByPincode(pincode: number) {
  const response = await axios.get<Location>(`/EduSphere/location/${pincode}/`);
  return response.data;
}

export function useGetLocationByPincode(pincode: number) {
  return useQuery({
    queryKey: queryKeys.static.pincodes(pincode),
    queryFn: () => getLocationByPincode(pincode),
    enabled: pincode.toString().length === 6,
  });
}
