import { apiClient } from "@/services/apiClient";

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  profile?: string;
  status?: string;
  created?: string;
}

export async function getUsers(): Promise<User[]> {
  return apiClient.get<User[]>('/users');
}

export async function getUserById(id: number): Promise<User | null> {
  return apiClient.get<User>(`/users/${id}`);
}

export async function createUser(user: Partial<User>): Promise<User | null> {
  return apiClient.post<User>('/users', user);
}

export async function updateUser(id: number, user: Partial<User>): Promise<User | null> {
  return apiClient.put<User>(`/users/${id}`, user);
}

export async function deleteUser(id: number): Promise<boolean> {
  await apiClient.delete(`/users/${id}`);
  return true;
}
