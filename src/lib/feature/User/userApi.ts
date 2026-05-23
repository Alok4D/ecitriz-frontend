import baseApi from "@/lib/api/baseApi";

export type UserRole = "USER" | "ADMIN" | "SUPERADMIN" | "TRAINER";

export type UpdateUserStatusPayload = {
    userId: string;
    status: "ACTIVE" | "SUSPENDED" | "BLOCKED" | string;
};

export type UpdateUserRolePayload = {
    userId: string;
    role: UserRole;
};

export type ApproveTrainerPayload = {
    userId: string;
};

export type ConnectTrainerPayload = {
    inviteCode: string;
};

export const userApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        // ===================== MY PROFILE =====================
        getMyProfile: builder.query<any, void>({
            query: () => ({
                url: "/users/me",
                method: "GET",
            }),
            providesTags: ["User"],
        }),

        updateMyProfile: builder.mutation<any, Record<string, any>>({
            query: (data) => ({
                url: "/users/update-profile",
                method: "PUT",
                body: data,
            }),
            invalidatesTags: ["User"],
        }),

        uploadMyProfilePhoto: builder.mutation<any, FormData>({
            query: (formData) => ({
                url: "/users/me/uploads-profile-photo",
                method: "POST",
                body: formData,
            }),
            invalidatesTags: ["User"],
        }),

        // ===================== ADMIN / SUPERADMIN LISTS =====================
        getAllUsers: builder.query<any, void>({
            query: () => ({
                url: "/users/all",
                method: "GET",
            }),
            providesTags: ["User"],
        }),

        getAllAdmins: builder.query<any, void>({
            query: () => ({
                url: "/users/admins",
                method: "GET",
            }),
            providesTags: ["User"],
        }),

        getAllSuspendedUsers: builder.query<any, void>({
            query: () => ({
                url: "/users/suspended-user",
                method: "GET",
            }),
            providesTags: ["User"],
        }),

        // ===================== ADMIN ACTIONS =====================
        updateUserStatus: builder.mutation<any, UpdateUserStatusPayload>({
            query: ({ userId, status }) => ({
                url: `/users/status/${userId}`,
                method: "PUT",
                body: { status },
            }),
            invalidatesTags: ["User"],
        }),

        updateUserRole: builder.mutation<any, UpdateUserRolePayload>({
            query: ({ userId, role }) => ({
                url: `/users/role/${userId}`,
                method: "PUT",
                body: { role },
            }),
            invalidatesTags: ["User"],
        }),

        approveTrainer: builder.mutation<any, ApproveTrainerPayload>({
            query: ({ userId }) => ({
                url: `/users/approve-trainer/${userId}`,
                method: "PATCH",
            }),
            invalidatesTags: ["User"],
        }),

        // ===================== TRAINERS (ADMIN/SUPERADMIN) =====================
        getAllTrainers: builder.query<any, void>({
            query: () => ({
                url: "/users/trainers",
                method: "GET",
            }),
            providesTags: ["User", "Trainee"],
        }),

        getSingleTrainer: builder.query<any, string>({
            query: (userId) => ({
                url: `/users/trainers/${userId}`,
                method: "GET",
            }),
            providesTags: ["User", "Trainee"],
        }),

        // ===================== TRAINER CONNECTION =====================
        connectTrainer: builder.mutation<any, ConnectTrainerPayload>({
            query: (data) => ({
                url: "/users/connect-trainer",
                method: "POST",
                body: data,
            }),
            invalidatesTags: ["User", "Trainee"],
        }),

        getTrainerByInviteCode: builder.query<any, string>({
            query: (inviteCode) => ({
                url: `/users/trainer/invite/${inviteCode}`,
                method: "GET",
            }),
            providesTags: ["User"],
        }),

        getMyReferrals: builder.query<any, void>({
            query: () => ({
                url: "/users/my-referrals",
                method: "GET",
            }),
            providesTags: ["Trainee", "User"],
        }),

        getMyInviteCode: builder.query<any, void>({
            query: () => ({
                url: "/users/my-invite-code",
                method: "GET",
            }),
            providesTags: ["User"],
        }),

        // ===================== PROFILE STATS =====================
        getMyProfileStats: builder.query<any, void>({
            query: () => ({
                url: "/users/profile/stats/me",
                method: "GET",
            }),
            providesTags: ["Analytics"],
        }),

        getUserProfileStats: builder.query<any, string>({
            query: (userId) => ({
                url: `/users/profile/stats/${userId}`,
                method: "GET",
            }),
            providesTags: ["Analytics"],
        }),

        // ===================== PUBLIC / GENERAL =====================
        getUserProfileById: builder.query<any, string>({
            query: (id) => ({
                url: `/users/${id}`,
                method: "GET",
            }),
            providesTags: ["User"],
        }),
    }),
    overrideExisting: true,
});

export const {
    // my profile
    useGetMyProfileQuery,
    useUpdateMyProfileMutation,
    useUploadMyProfilePhotoMutation,

    // admin lists
    useGetAllUsersQuery,
    useGetAllAdminsQuery,
    useGetAllSuspendedUsersQuery,

    // admin actions
    useUpdateUserStatusMutation,
    useUpdateUserRoleMutation,
    useApproveTrainerMutation,

    // trainers
    useGetAllTrainersQuery,
    useGetSingleTrainerQuery,

    // trainer connection
    useConnectTrainerMutation,
    useGetTrainerByInviteCodeQuery,
    useGetMyReferralsQuery,
    useGetMyInviteCodeQuery,

    // stats
    useGetMyProfileStatsQuery,
    useGetUserProfileStatsQuery,

    // public/general
    useGetUserProfileByIdQuery,
} = userApi;
