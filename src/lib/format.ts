const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

export const formatPrice = (value: number | string | undefined) => usd.format(Number(value) || 0);

export const formatDate = (iso?: string) =>
  iso
    ? new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    : "";

export const effectivePrice = (p: { price: number; priceAfterDiscount?: number }) =>
  p.priceAfterDiscount && p.priceAfterDiscount < p.price ? p.priceAfterDiscount : p.price;

export const discountPercent = (p: { price: number; priceAfterDiscount?: number }) =>
  p.priceAfterDiscount && p.priceAfterDiscount < p.price
    ? Math.round((1 - p.priceAfterDiscount / p.price) * 100)
    : 0;

export const getErrorMessage = (error: unknown, fallback = "Something went wrong") => {
  const data = (error as { data?: { message?: string; errors?: { msg: string }[] } })?.data;
  return data?.errors?.[0]?.msg ?? data?.message ?? fallback;
};
