import baseApi from "@/lib/api/baseApi";

const contactApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    submitContact: builder.mutation({
      query: (data) => ({
        url: "/contact/submit",
        method: "POST",
        body: data,
      }),
    }),
  }),
  overrideExisting: true,
});

export const { useSubmitContactMutation } = contactApi;
export default contactApi;
