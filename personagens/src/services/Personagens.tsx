import { api } from "../lib/api";
import type { People } from "../features/people.type";

export async function getPeople(): Promise<People[]> {
  const response = await api.get<People[]>("/people");

  return response.data;
}