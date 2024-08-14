export interface IProduct {
  _id: string;
  title: string;
  slug: string;
  description: string;
  quantity: number;
  sold: number;
  price: number;
  priceAfterDiscount: number; // Added this field
  availableColors: string[]; // Keep this as an array of strings
  imageCover: string;
  images: string[];
  category: string;
  subcategory: string[];
  ratingsQuantity: number;
  reviews: string[];
  sizes?: string[]; // Optional if not provided in response
  colors?: string[]; // Optional if not provided in response
  brand: string;
}

export interface ICategory {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface IGetCategoryListResponse {
  results: number;
  paginationResult: {
    currentPage: number;
    numberOfPages: number;
    limit: number;
  };
  data: ICategory[];
}

export interface IGetCategoryResponse {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface IBrand {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

// Interfaces for API response
export interface IPaginationResult {
  currentPage: number;
  numberOfPages: number;
  limit: number;
}

export interface IGetBrandsResponse {
  results: number;
  paginationResult: IPaginationResult;
  data: IBrand[];
}


// export interface ICategory {
//   id: number;
//   attributes: {
//     title: string;
//   };
// }

// export interface IThumbnail {
//   data: {
//     attributes: {
//       url: string;
//     };
//   };
// }

// export interface IProductAttributes {
//   title: string;
//   description: string;
//   price: number;
//   stock?: number;
//   thumbnail: IThumbnail;
//   categories: {
//     data: ICategory[];
//   };
// }

// export interface IProduct {
//   id: number;
//   attributes: IProductAttributes;
//   quantity?: number | undefined;
// }

// export interface IProductsResponse {
//   data: IProduct[];
//   meta: {
//     pagination: {
//       total: number;
//     };
//   };
// }

// export interface ICategoryResponse {
//   data: ICategory[];
// }

// export interface IUser {
//   id: number;
//   attributes: {
//     username: string;
//     email: string;
//   };
// }

// export interface IUsersResponse {
//   data: IUser[];
//   length: number;
// }
