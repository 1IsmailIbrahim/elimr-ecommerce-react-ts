import { IProduct } from "@/interfaces";
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const productsApiSlice = createApi({
  reducerPath: "products",
  tagTypes: ["Products"],
  refetchOnReconnect: true,
  refetchOnMountOrArgChange: true,
  baseQuery: fetchBaseQuery({
    baseUrl: "https://ecommerce-backend-chi-rose.vercel.app/api/v1",
  }),
  endpoints: (builder) => ({
    getProductList: builder.query<
      { data: IProduct[]; total: number },
      { limit: number; page: number }
    >({
      query: (arg) => {
        return {
          url: `/products?limit=${arg.limit}&page=${arg.page}`,
        };
      },
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ _id }) => ({
                type: "Products" as const,
                id: _id,
              })),
              { type: "Products", id: "LIST" },
            ]
          : [{ type: "Products", id: "LIST" }],
    }),
    getProductListLike: builder.query<
      { data: IProduct },
      { category?: string }
    >({
      query: (arg) => {
        return {
          url: arg.category
            ? `/products?category=${arg.category}`
            : `/products`,
        };
      },
    }),
    getProduct: builder.query<{ data: IProduct }, { id: string }>({
      query: (arg) => {
        return {
          url: `/products/${arg.id}`,
        };
      },
    }),

    createProduct: builder.mutation<IProduct, Partial<IProduct>>({
      query: (body) => {
        return {
          url: `/products`,
          method: "POST",
          body,
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        };
      },
      invalidatesTags: [{ type: "Products", id: "LIST" }],
    }),
    //     updateProduct: builder.mutation<
    //       IProduct,
    //       { id: string; body: Partial<IProduct> }
    //     >({
    //       query: ({ id, body }) => {
    //         return {
    //           url: `/products/${id}`,
    //           method: "PUT",
    //           body,
    //           headers: {
    //             Authorization: `Bearer ${localStorage.getItem("token")}`,
    //           },
    //         };
    //       },
    //       async onQueryStarted({ id, ...patch }, { dispatch, queryFulfilled }) {
    //         const patchResult = dispatch(
    //           productsApiSlice.util.updateQueryData(
    //             "getProductList",
    //             id,
    //             (draft) => {
    //               Object.assign(draft, patch);
    //             }
    //           )
    //         );
    //         try {
    //           await queryFulfilled;
    //         } catch {
    //           patchResult.undo();
    //         }
    //       },
    //       invalidatesTags: [{ type: "Products", id: "LIST" }],
    //     }),
    //     deleteProduct: builder.mutation<{ success: boolean }, string>({
    //       query: (id) => {
    //         return {
    //           url: `/products/${id}`,
    //           method: "DELETE",
    //           headers: {
    //             Authorization: `Bearer ${localStorage.getItem("token")}`,
    //           },
    //         };
    //       },
    //       invalidatesTags: [{ type: "Products", id: "LIST" }],
    //     }),
    //     getProductListByCategory: builder.query<
    //       { data: IProduct[] },
    //       { id: string; limit: number; page: number }
    //     >({
    //       query: (arg) => {
    //         return {
    //           url: `/products?category=${arg.id}&limit=${arg.limit}&page=${arg.page}`,
    //         };
    //       },
    //     }),
    //     getProductListByBrand: builder.query<
    //       { data: IProduct[] },
    //       { id: string; limit: number; page: number }
    //     >({
    //       query: (arg) => {
    //         return {
    //           url: `/products?brand=${arg.id}&limit=${arg.limit}&page=${arg.page}`,
    //         };
    //       },
    //     }),
    //     getProductBySearchBar: builder.query<
    //       { data: IProduct[] },
    //       { word: string }
    //     >({
    //       query: (arg) => {
    //         return {
    //           url: `/products?keyword=${arg.word}`,
    //         };
    //       },
    //     }),
    //     // eslint-disable-next-line @typescript-eslint/no-explicit-any
    //     SearchProducts: builder.query<{ data: IProduct[] }, any>({
    //       query: (arg) => {
    //         const categories =
    //           arg.category
    //             ?.map((val: string) => `category[in][]=${val}`)
    //             .join("&") || "";
    //         const brands =
    //           arg.brand?.map((val: string) => `brand[in][]=${val}`).join("&") || "";
    //         const priceFrom = arg.priceFrom ? `price[gte]=${arg.priceFrom}` : "";
    //         const priceTo = arg.priceTo ? `price[lte]=${arg.priceTo}` : "";
    //         const sort = arg.sort ? `&sort=${arg.sort}` : "";
    //         const limit = arg.limit ? `&limit=${arg.limit}` : "";
    //         const page = arg.page ? `&page=${arg.page}` : "";

    //         const queryParams = [
    //           categories,
    //           brands,
    //           priceFrom,
    //           priceTo,
    //           sort,
    //           limit,
    //           page,
    //         ]
    //           .filter(Boolean)
    //           .join("&");

    //         return {
    //           url: `/products?${queryParams}`,
    //         };
    //       },
    //     }),
  }),
});

export const {
  useGetProductListQuery,
  useCreateProductMutation,
  useGetProductQuery,
  useGetProductListLikeQuery,
  // useDeleteProductMutation,
  // useUpdateProductMutation,
  // useGetProductListByCategoryQuery,
  // useGetProductListByBrandQuery,
  // useSearchProductsQuery,
  // useGetProductBySearchBarQuery,
} = productsApiSlice;
