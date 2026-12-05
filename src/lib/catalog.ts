export const PRICE_RANGES = [
  { id: "0-100", label: "Under $100", min: 0, max: 100 },
  { id: "100-500", label: "$100 – $500", min: 100, max: 500 },
  { id: "500-1500", label: "$500 – $1,500", min: 500, max: 1500 },
  { id: "1500-5000", label: "$1,500 – $5,000", min: 1500, max: 5000 },
  { id: "5000-", label: "$5,000 and up", min: 5000, max: 0 },
];

export interface FilterState {
  category: string[];
  brand: string[];
  price: string;
}
