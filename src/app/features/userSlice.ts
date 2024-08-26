import {
  ChangePasswordRequest,
  UpdateUserRequest,
  IUser,
  IUserResponse,
} from "@/interfaces";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const userApiSlice = createApi({
  reducerPath: "userapi",
  tagTypes: ["UserApi"],
  refetchOnReconnect: true,
  refetchOnMountOrArgChange: true,
  baseQuery: fetchBaseQuery({
    baseUrl: `${import.meta.env.VITE_SERVER_URL}/users`,
  }),
  endpoints: (builder) => ({
    getUser: builder.query<IUser, void>({
      query: () => {
        return {
          url: `/getMe`,
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        };
      },
      providesTags: [{ type: "UserApi", id: "LIST" }],
    }),
    getUsersList: builder.query<IUserResponse, void>({
      query: () => ({
        url: ``,
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }),
    }),
    updateUser: builder.mutation<IUser, UpdateUserRequest>({
      query: (body) => {
        return {
          url: `/updateMe`,
          method: "PUT",
          body,
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        };
      },
      async onQueryStarted(patch, { dispatch, queryFulfilled }) {
        const id = localStorage.getItem("userId");
        if (!id) return;

        const patchResult = dispatch(
          userApiSlice.util.updateQueryData("getUser", undefined, (draft) => {
            Object.assign(draft, patch);
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
      invalidatesTags: [{ type: "UserApi", id: "LIST" }],
    }),

    changeMyPassword: builder.mutation<void, ChangePasswordRequest>({
      query: (body) => {
        return {
          url: `/changeMyPassword`,
          method: "PUT",
          body,
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        };
      },
      async onQueryStarted(patch, { dispatch, queryFulfilled }) {
        const id = localStorage.getItem("userId");
        if (!id) return;

        const patchResult = dispatch(
          userApiSlice.util.updateQueryData("getUser", undefined, (draft) => {
            Object.assign(draft, patch);
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
      invalidatesTags: [{ type: "UserApi", id: "LIST" }],
    }),
  }),
});

export const {
  useGetUserQuery,
  useUpdateUserMutation,
  useChangeMyPasswordMutation,
  useGetUsersListQuery,
} = userApiSlice;
