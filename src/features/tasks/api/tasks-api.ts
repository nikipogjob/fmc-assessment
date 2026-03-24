import { baseApi } from '@/shared/api/base-api';
import { CreateTaskRequest, Task, UpdateTaskRequest } from '../model/types';

export const taskApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        getTasks: builder.query<Task[], void>({
            query: () => ({
                url: '/tasks',
                method: 'GET'
            }),
            providesTags: (result) =>
                result
                    ? [
                        ...result.map(({ id }) => ({
                            type: 'Tasks' as const,
                            id,
                        })),
                        { type: 'Tasks' as const, id: 'LIST' },
                    ]
                    : [{ type: 'Tasks' as const, id: 'LIST' }],
            keepUnusedDataFor: 300,
        }),

        createTask: builder.mutation<Task, CreateTaskRequest>({
            query: (body) => ({
                url: '/tasks',
                method: 'POST',
                data: body,
            }),
            invalidatesTags: [{ type: 'Tasks', id: 'LIST' }],
        }),

        updateTask: builder.mutation<
            Task,
            { taskId: string; body: UpdateTaskRequest }
        >({
            query: ({ taskId, body }) => ({
                url: `/tasks/${taskId}`,
                method: 'PATCH',
                data: body,
            }),
            invalidatesTags: (_, __, { taskId }) => [
                { type: 'Tasks', id: taskId },
                { type: 'Tasks', id: 'LIST' },
            ],
        }),

        deleteTask: builder.mutation<{ success: boolean }, string>({
            query: (taskId) => ({
                url: `/tasks/${taskId}`,
                method: 'DELETE',
            }),
            invalidatesTags: (_, __, taskId) => [
                { type: 'Tasks', id: taskId },
                { type: 'Tasks', id: 'LIST' },
            ],
        }),
    }),
});

export const {
    useGetTasksQuery,
    useCreateTaskMutation,
    useDeleteTaskMutation,
    useUpdateTaskMutation
} = taskApi;