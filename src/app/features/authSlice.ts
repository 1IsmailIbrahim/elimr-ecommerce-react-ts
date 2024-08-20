import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const authApiSlice = createApi({
  reducerPath: "auth",

  baseQuery: fetchBaseQuery({
    baseUrl: `${import.meta.env.VITE_SERVER_URL}/auth`,
  }),
  endpoints: (builder) => ({
    signUp: builder.mutation({
      query: (body) => {
        return {
          url: `/signup`,
          method: "POST",
          body,
        };
      },
    }),
    logIn: builder.mutation({
      query: (body) => {
        return {
          url: `/login`,
          method: "POST",
          body,
        };
      },
    }),
    forgetPass: builder.mutation({
      query: (body) => {
        return {
          url: `/forgotPasswords`,
          method: "POST",
          body,
        };
      },
    }),
    verifyCode: builder.mutation({
      query: (body) => {
        return {
          url: `/verifyResetCode`,
          method: "POST",
          body,
        };
      },
    }),
    resetPassword: builder.mutation({
      query: (body) => {
        return {
          url: `/resetPassword`,
          method: "PUT",
          body,
        };
      },
    }),
  }),
});

export const {
  useSignUpMutation,
  useLogInMutation,
  useForgetPassMutation,
  useVerifyCodeMutation,
  useResetPasswordMutation,
} = authApiSlice;
