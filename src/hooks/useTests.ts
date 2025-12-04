import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getTests, getTestById, createTest, updateTest, deleteTest, Test } from "@/services/api/testService";
import { toast } from "sonner";

export function useTests(category?: "standard" | "recruitment") {
    return useQuery({
        queryKey: ["tests", category],
        queryFn: () => getTests(category),
    });
}

export function useTest(id: number) {
    return useQuery({
        queryKey: ["tests", id],
        queryFn: () => getTestById(id),
        enabled: !!id,
    });
}

export function useCreateTest() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createTest,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tests"] });
            toast.success("Test created successfully");
        },
        onError: (error) => {
            toast.error(`Failed to create test: ${error.message}`);
        },
    });
}

export function useUpdateTest() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: { id: number; data: Partial<Test> }) => updateTest(id, data),
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ["tests"] });
            if (data?.id) {
                queryClient.invalidateQueries({ queryKey: ["tests", data.id] });
            }
            toast.success("Test updated successfully");
        },
        onError: (error) => {
            toast.error(`Failed to update test: ${error.message}`);
        },
    });
}

export function useDeleteTest() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteTest,
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["tests"] });
            toast.success("Test deleted successfully");
        },
        onError: (error) => {
            toast.error(`Failed to delete test: ${error.message}`);
        },
    });
}
