import baseApi from "@/lib/api/baseApi";

const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: ({ email, password }) => ({
        url: "/auth/login",
        method: "POST",
        body: { email, password },
      }),
    }),

    register: builder.mutation({
      query: (payload) => ({
        url: "/auth/create-account",
        method: "POST",
        body: payload,
      }),
    }),

    // // ✅ SEND OTP
    // sendSignupOtp: builder.mutation({
    //   query: ({ email }) => ({
    //     url: "/auth/email-verify",
    //     method: "POST",
    //     body: { email },
    //   }),
    // }),

    // ✅ VERIFY OTP
    verifySignupOtp: builder.mutation({
      query: ({ userId, otpCode }) => ({
        url: "/auth/email-verify",
        method: "POST",
        body: { userId, otpCode },
      }),
    }),

    // ✅ RESET OTP
    sendResetOtp: builder.mutation({
      query: ({ email }) => ({
        url: "/user/send-reset-otp",
        method: "POST",
        body: { email },
      }),
    }),

    // ✅ VERIFY OTP + RESET PASSWORD
    resetPasswordOtp: builder.mutation({
      query: ({ email, otp, newPassword }) => ({
        url: "/user/reset-password-otp",
        method: "POST",
        body: {
          email,
          otp,
          newPassword,
        },
      }),
    }),

    getMeUser: builder.query({
      query: () => ({
        url: "/users/me",
        method: "GET",
      }),
    }),

    changePassword: builder.mutation({
      query: (data) => ({
        url: "/auth/change-password",
        method: "POST",
        body: data,
      }),
    }),

    logout: builder.mutation({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      }),
    }),

    updateProfile: builder.mutation({
      query: (data) => ({
        url: "/users/update-profile",
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),

    uploadProfilePhoto: builder.mutation({
      query: (formData) => ({
        url: "/users/me/uploads-profile-photo",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["User"],
    }),

    updateUserStatus: builder.mutation({
      query: ({ id, status }) => ({
        url: `/users/status/${id}`,
        method: "PUT",
        body: { status },
      }),
    }),

    updateUserRole: builder.mutation({
      query: ({ userId, role }) => ({
        url: `/users/role/${userId}`,
        method: "PUT",
        body: { role },
      }),
    }),
  }),
  overrideExisting: true,
});

export const {
  useLoginMutation,
  useRegisterMutation,
//   useSendSignupOtpMutation,
  useVerifySignupOtpMutation,
  useSendResetOtpMutation,
  useResetPasswordOtpMutation,
  useGetMeUserQuery,
  useChangePasswordMutation,
  useLogoutMutation,
  useUpdateProfileMutation,
  useUploadProfilePhotoMutation,
  useUpdateUserStatusMutation,
  useUpdateUserRoleMutation,
} = authApi;
