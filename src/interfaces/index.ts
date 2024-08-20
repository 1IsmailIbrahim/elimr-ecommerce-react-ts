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
  reviews: string[];
  sizes?: string[]; // Optional if not provided in response
  colors?: string[]; // Optional if not provided in response
  brand: string;
  ratingsQuantity: number;
  ratingsAverage: number;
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

export interface IReview {
  _id: string;
  review: string;
  rating: number;
  user: {
    _id: string;
    name: string;
  };
  product: string;
  createdAt: string;
  updatedAt: string;
}

export interface IGetReviewListResponse {
  results: number;
  paginationResult: {
    currentPage: number;
    numberOfPages: number;
    limit: number;
  };
  data: IReview[];
}

export interface IGetReviewListArgs {
  limit: number;
  page: number;
  productId: string;
}

export interface ICartResponse {
  data: {
    products: IProduct[];
  };
}

export interface IAddToCartRequest {
  _id: string;
  color?: string;
  quantity?: number;
}

export interface IUpdateQuantityBody {
  quantity: number;
}
