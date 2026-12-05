import {
  ChangePasswordRequest,
  UpdateUserRequest,
  IUser,
  IUserResponse,
} from "@/interfaces";
import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "@/app/baseQuery";

export const userApiSlice = createApi({
  reducerPath: "userapi",
  tagTypes: ["UserApi"],
  refetchOnReconnect: true,
  refetchOnMountOrArgChange: true,
  baseQuery: baseQuery("/users"),
  endpoints: (builder) => ({
    getUser: builder.query<IUser, void>({
      query: () => {
        return {
          url: `/getMe`,
        };
      },
      providesTags: [{ type: "UserApi", id: "LIST" }],
    }),
    getUsersList: builder.query<IUserResponse, void>({
      query: () => ({
        url: ``,
      }),
    }),
    updateUser: builder.mutation<IUser, UpdateUserRequest>({
      query: (body) => {
        return {
          url: `/updateMe`,
          method: "PUT",
          body,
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
