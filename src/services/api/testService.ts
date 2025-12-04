import { apiClient } from "@/services/apiClient";

export interface Test {
  id: number;
  title: string;
  status: string;
  createdBy: string;
  lastUpdated: string;
  questions: number;
  archived: boolean;
  category?: "standard" | "recruitment";
  antifraud?: boolean;
}

export async function getTests(category?: "standard" | "recruitment"): Promise<Test[]> {
  const query = category ? `?category=${category}` : '';
  return apiClient.get<Test[]>(`/tests${query}`);
}

export async function getTestById(id: number): Promise<Test | null> {
  return apiClient.get<Test>(`/tests/${id}`);
}

export async function createTest(test: Partial<Test>): Promise<Test | null> {
  return apiClient.post<Test>('/tests', test);
}

export async function updateTest(id: number, test: Partial<Test>): Promise<Test | null> {
  return apiClient.put<Test>(`/tests/${id}`, test);
}

export async function deleteTest(id: number): Promise<boolean> {
  await apiClient.delete(`/tests/${id}`);
  return true;
}

export async function archiveTest(id: number): Promise<boolean> {
  await apiClient.post(`/tests/${id}/archive`, {});
  return true;
}
