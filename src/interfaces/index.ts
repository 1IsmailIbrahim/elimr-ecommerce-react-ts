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
  brand: string;
  ratingsQuantity: number;
  ratingsAverage: number;
}

export interface ICategory {
  _id: string;
  name: string;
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
  nextPage: number;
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
  createdAt?: string;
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

export interface ICartProduct {
  product: IProduct;
  count: number;
  color: string;
  priceAfterDiscount: number;
  price: number;
  _id: string;
}

export interface ICartData {
  products: ICartProduct[];
  cartOwner: string;
  _id: string;
  totalCartPrice: number;
  totalAfterDiscount?: number;
  coupon?: string;
}

export interface ICartResponse {
  status: string;
  message: string;
  numOfCartItems: number;
  data: ICartData;
}

export interface IAddProductToCartRequest {
  productId: string;
  color: string;
}

export interface IUpdateQuantityRequest {
  id: string;
  body: {
    count: number;
  };
}

// Add the updated fields to your ICartResponse interface
export interface ICartCouponResponse {
  status: string;
  numOfCartItems: number;
  coupon?: string;
  data: {
    _id: string;
    products: ICartProduct[];
    cartOwner: string;
    totalCartPrice: number;
    totalAfterDiscount?: number;
    coupon?: string;
  };
}

export interface User {
  _id: string;
  name: string;
  slug?: string;
  email: string;
  phone: string;
  password: string;
  role: string;
  active: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  wishlist?: any[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  addresses?: any[];
}

export interface IUser {
  data: {
    length: number;
    _id: string;
    name: string;
    slug?: string;
    email: string;
    phone: string;
    password: string;
    role: string;
    active: boolean;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    wishlist?: any[];
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    addresses?: any[];
  };
}
// Define the API response structure
export interface IUserResponse {
  results: number;
  paginationResult: IPaginationResult;
  data: User[];
}

export interface UpdateUserRequest {
  username?: string;
  email?: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  password: string;
  passwordConfirm: string;
}

// Define the address interface
export interface IAddress {
  alias: string;
  details: string;
  phone: string;
  city: string;
  postalCode: string;
  _id: string;
}

export interface IAddressResponse {
  status: string;
  message: string;
  data: IAddress[];
}

interface WishlistItem {
  id: string;
}

export interface WishlistResponse {
  data: IProduct[];
}

export interface AddToWishlistPayload {
  productId: string;
}

export interface AddToWishlistResponse {
  status: string;
  message: string;
  data: WishlistItem[];
}

export interface Order {
  _id: string;
  createdAt: string;
  updatedAt: string;
  cartItems: ICartProduct[];
  isDelivered: boolean;
  isPaid: boolean;
  paymentMethodType: "cash" | "card" | "CASH" | "CARD";
  shippingAddress?: { details?: string; phone?: string; city?: string; postalCode?: string };
  paidAt?: string;
  deliveredAt?: string;
  shippingPrice: number;
  taxPrice: number;
  totalOrderPrice: number;
  user: {
    _id: string;
    name: string;
    email: string;
    phone: string;
  };
}

export interface OrdersResponse {
  status: string;
  results: number;
  paginationResult: IPaginationResult;
  data: Order[];
}

export interface CreateOrderPayload {
  shippingAddress: { details: string; phone: string; city: string; postalCode?: string };
}

export interface CreateCardOrderParams {
  id: string;
}

export interface CardResponse {
  success: string;
  session: { url: string };
}
