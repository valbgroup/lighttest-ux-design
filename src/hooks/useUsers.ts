import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getUsers, getUserById, createUser, updateUser, deleteUser, User } from "@/services/api/userService";
import { toast } from "sonner";

export function useUsers() {
    return useQuery({
        queryKey: ["users"],
        queryFn: getUsers,
    });
}

export function useUser(id: number) {
    return useQuery({
        queryKey: ["users", id],
        queryFn: () => getUserById(id),
        enabled: !!id,
    });
}

export function useCreateUser() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createUser,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["users"] });
            toast.success("User created successfully");
        },
        onError: (error) => {
            toast.error(`Failed to create user: ${error.message}`);
        },
    });
}

export function useUpdateUser() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: { id: number; data: Partial<User> }) => updateUser(id, data),
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ["users"] });
            if (data?.id) {
                queryClient.invalidateQueries({ queryKey: ["users", data.id] });
            }
            toast.success("User updated successfully");
        },
        onError: (error) => {
            toast.error(`Failed to update user: ${error.message}`);
        },
    });
}

export function useDeleteUser() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteUser,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["users"] });
            toast.success("User deleted successfully");
        },
        onError: (error) => {
            toast.error(`Failed to delete user: ${error.message}`);
        },
    });
}
