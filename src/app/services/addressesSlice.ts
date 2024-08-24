import { IAddress, IAddressResponse } from "@/interfaces";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const addressesApiSlice = createApi({
  reducerPath: "addresses",
  tagTypes: ["Addresses"],
  refetchOnReconnect: true,
  refetchOnMountOrArgChange: true,
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_SERVER_URL,
  }),
  endpoints: (builder) => ({
    // GET Addresses
    getAddressList: builder.query<IAddressResponse, void>({
      query: () => {
        return {
          url: `/addresses`,
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        };
      },
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ _id }) => ({
                type: "Addresses" as const,
                id: _id,
              })),
              { type: "Addresses", id: "LIST" },
            ]
          : [{ type: "Addresses", id: "LIST" }],
    }),

    // GET Address
    getAddress: builder.query<IAddressResponse, string>({
      query: (id) => {
        return {
          url: `/addresses/${id}`,
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        };
      },
    }),

    // Create Address
    createAddress: builder.mutation<IAddressResponse, Omit<IAddress, "_id">>({
      query: (body) => {
        return {
          url: `/addresses`,
          method: "POST",
          body,
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        };
      },
      invalidatesTags: [{ type: "Addresses", id: "LIST" }],
    }),

    // Delete Address
    deleteAddress: builder.mutation<void, string>({
      query: (id) => {
        return {
          url: `/addresses/${id}`,
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        };
      },
      invalidatesTags: [{ type: "Addresses", id: "LIST" }],
    }),

    // Update Address
    updateAddress: builder.mutation<
      IAddressResponse,
      { id: string; body: Omit<IAddress, "_id"> }
    >({
      query: ({ id, body }) => {
        return {
          url: `/addresses/${id}`,
          method: "PUT",
          body,
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        };
      },
      async onQueryStarted({ id, ...patch }, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          addressesApiSlice.util.updateQueryData(
            "getAddressList",
            undefined, 
            (draft) => {
              const addressToUpdate = draft.data.find(
                (address) => address._id === id
              );
              if (addressToUpdate) {
                Object.assign(addressToUpdate, patch.body); // Apply the patch to the correct address
              }
            }
          )
        );
        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },

      invalidatesTags: [{ type: "Addresses", id: "LIST" }],
    }),
  }),
});

// Export hooks
export const {
  useGetAddressListQuery,
  useGetAddressQuery,
  useCreateAddressMutation,
  useDeleteAddressMutation,
  useUpdateAddressMutation,
} = addressesApiSlice;
