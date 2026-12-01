import { useQuery } from "@tanstack/react-query";
import { getPeople } from "../services/Personagens";

export function usePeople() {
  return useQuery({
    queryKey: ["people"],
    queryFn: getPeople,
  });
}