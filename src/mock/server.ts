// In-browser stand-in for the Express API (ecommerce-backend).
// Same routes and response shapes, data kept in localStorage.
import seed from "./seed.json";

type Doc = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

interface DB {
  products: Doc[];
  categories: Doc[];
  brands: Doc[];
  reviews: Doc[];
  users: Doc[];
  carts: Doc[];
  orders: Doc[];
  coupons: Doc[];
}

export interface MockRequest {
  url: string;
  method: string;
  body?: unknown;
  token?: string | null;
}

export interface MockResponse {
  status: number;
  data?: unknown;
}

const KEY = "elimr-demo-db-v1";

export const DEMO_ACCOUNTS = {
  customer: { email: "demo@elimr.store", password: "demo1234" },
  admin: { email: "admin@elimr.store", password: "admin1234" },
};

const newId = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(12)))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

function seedOrders(products: Doc[], users: Doc[]) {
  // a few past orders so the dashboard and history aren't empty
  const orders: Doc[] = [];
  const now = Date.now();
  for (let i = 0; i < 18; i++) {
    const user = users[i % users.length];
    const items = [products[(i * 7) % products.length], products[(i * 11 + 3) % products.length]]
      .slice(0, (i % 2) + 1)
      .map((p, k) => ({
        _id: newId(),
        product: p._id,
        count: ((i + k) % 3) + 1,
        color: p.availableColors[0] ?? "",
        price: p.price,
        priceAfterDiscount: p.priceAfterDiscount,
      }));
    const total = items.reduce((s, it) => s + (it.priceAfterDiscount ?? it.price) * it.count, 0);
    const created = new Date(now - (i * 2.3 + 1) * 86400000).toISOString();
    orders.push({
      _id: newId(),
      user: user._id,
      cartItems: items,
      shippingAddress: { details: "12 Nile Corniche", phone: "01012345678", city: "Cairo" },
      taxPrice: 0,
      shippingPrice: 0,
      totalOrderPrice: total,
      paymentMethodType: i % 3 === 0 ? "card" : "cash",
      isPaid: i % 3 === 0 || i > 6,
      isDelivered: i > 4,
      createdAt: created,
      updatedAt: created,
    });
  }
  return orders;
}

function freshDB(): DB {
  const customer = {
    _id: newId(),
    name: "Sara Adel",
    email: DEMO_ACCOUNTS.customer.email,
    phone: "01012345678",
    password: DEMO_ACCOUNTS.customer.password,
    role: "user",
    active: true,
    wishlist: [seed.products[2]._id, seed.products[21]._id],
    addresses: [
      { _id: newId(), alias: "Home", details: "12 Nile Corniche, Garden City", phone: "01012345678", city: "Cairo", postalCode: "11519" },
    ],
  };
  const admin = {
    _id: newId(),
    name: "Laila Hassan",
    email: DEMO_ACCOUNTS.admin.email,
    phone: "01198765432",
    password: DEMO_ACCOUNTS.admin.password,
    role: "admin",
    active: true,
    wishlist: [],
    addresses: [],
  };
  const reviewers = new Map<string, Doc>();
  for (const r of seed.reviews) {
    if (!reviewers.has(r.user._id)) {
      const email = r.user.name.toLowerCase().replace(/[^a-z]+/g, ".") + "@mail.com";
      reviewers.set(r.user._id, { _id: r.user._id, name: r.user.name, email, phone: "", password: newId(), role: "user", active: true, wishlist: [], addresses: [] });
    }
  }
  const users = [customer, admin, ...reviewers.values()];
  const orders = seedOrders(seed.products, [customer, ...[...reviewers.values()].slice(0, 8)]);
  return {
    products: structuredClone(seed.products),
    categories: structuredClone(seed.categories),
    brands: structuredClone(seed.brands),
    reviews: structuredClone(seed.reviews),
    users,
    carts: [],
    orders,
    coupons: [{ _id: newId(), name: "WELCOME10", discount: 10, expire: "2099-01-01" }],
  };
}

let db: DB | null = null;

function load(): DB {
  if (db) return db;
  try {
    const raw = localStorage.getItem(KEY);
    db = raw ? (JSON.parse(raw) as DB) : freshDB();
  } catch {
    db = freshDB();
  }
  return db;
}

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(db));
  } catch {
    // storage full (big uploaded images) - keep working in memory
  }
}

export function resetDemoData() {
  localStorage.removeItem(KEY);
  db = null;
}

// ---------- helpers

const ok = (data: unknown, status = 200): MockResponse => ({ status, data });
const fail = (status: number, message: string): MockResponse => ({
  status,
  data: { status: status >= 500 ? "error" : "fail", message },
});

function paginate<T>(items: T[], q: URLSearchParams, defLimit = 50) {
  const page = Number(q.get("page")) || 1;
  const limit = Number(q.get("limit")) || defLimit;
  const total = items.length;
  const numberOfPages = Math.max(1, Math.ceil(total / limit));
  const pagination: Doc = { currentPage: page, numberOfPages, limit };
  if (page * limit < total) pagination.nextPage = page + 1;
  if (page > 1) pagination.prevPage = page - 1;
  return { results: total, paginationResult: pagination, data: items.slice((page - 1) * limit, page * limit) };
}

const multi = (q: URLSearchParams, key: string) => [
  ...q.getAll(`${key}[in][]`),
  ...q.getAll(`${key}[in]`).flatMap((v) => v.split(",")),
  ...q.getAll(key),
].filter(Boolean);

function sortBy(items: Doc[], sort: string | null) {
  const fields = (sort || "-createdAt").split(",");
  return [...items].sort((a, b) => {
    for (const f of fields) {
      const desc = f.startsWith("-");
      const k = desc ? f.slice(1) : f;
      const av = k === "price" ? a.priceAfterDiscount ?? a.price : a[k];
      const bv = k === "price" ? b.priceAfterDiscount ?? b.price : b[k];
      if (av === bv) continue;
      return (av > bv ? 1 : -1) * (desc ? -1 : 1);
    }
    return 0;
  });
}

async function readBody(body: unknown): Promise<Doc> {
  if (!(body instanceof FormData)) return (body as Doc) ?? {};
  const out: Doc = {};
  for (const [key, value] of body.entries()) {
    const v = value instanceof File ? await fileToUrl(value) : value;
    if (key === "images" || key === "availableColors") (out[key] ||= []).push(v);
    else out[key] = v;
  }
  return out;
}

function fileToUrl(file: File): Promise<string> {
  if (!file.size) return Promise.resolve("");
  // small files are stored inline so they survive a reload
  if (file.size > 400_000) return Promise.resolve(URL.createObjectURL(file));
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.readAsDataURL(file);
  });
}

const publicUser = (u: Doc) => {
  const { password: _pw, ...rest } = u; // eslint-disable-line @typescript-eslint/no-unused-vars
  return rest;
};

const productSummary = (d: DB, id: string) => {
  const p = d.products.find((x) => x._id === id);
  if (!p) return { _id: id, title: "Removed product", imageCover: "", images: [], price: 0 };
  const brand = d.brands.find((b) => b._id === p.brand);
  const category = d.categories.find((c) => c._id === p.category);
  return {
    _id: p._id,
    title: p.title,
    imageCover: p.imageCover,
    images: p.images,
    ratingsAverage: p.ratingsAverage,
    ratingsQuantity: p.ratingsQuantity,
    availableColors: p.availableColors,
    price: p.price,
    priceAfterDiscount: p.priceAfterDiscount,
    brand: brand ? { name: brand.name } : null,
    category: category ? { name: category.name } : null,
  };
};

function cartView(d: DB, cart: Doc) {
  return {
    ...cart,
    products: cart.products.map((it: Doc) => ({ ...it, product: productSummary(d, it.product) })),
  };
}

function recalc(cart: Doc) {
  cart.totalCartPrice = cart.products.reduce(
    (s: number, it: Doc) => s + (it.priceAfterDiscount || it.price) * it.count,
    0
  );
  delete cart.totalAfterDiscount;
  delete cart.coupon;
}

function orderView(d: DB, o: Doc) {
  const u = d.users.find((x) => x._id === o.user);
  return {
    ...o,
    user: u ? { _id: u._id, name: u.name, email: u.email, phone: u.phone } : { _id: o.user, name: "Deleted user", email: "", phone: "" },
    cartItems: o.cartItems.map((it: Doc) => ({ ...it, product: productSummary(d, it.product) })),
  };
}

function refreshRating(d: DB, productId: string) {
  const p = d.products.find((x) => x._id === productId);
  if (!p) return;
  const rs = d.reviews.filter((r) => r.product === productId);
  p.ratingsQuantity = rs.length;
  p.ratingsAverage = rs.length ? +(rs.reduce((s, r) => s + r.rating, 0) / rs.length).toFixed(1) : 0;
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// ---------- router

export async function handle(req: MockRequest): Promise<MockResponse> {
  const d = load();
  const [pathPart, qs = ""] = req.url.split("?");
  const q = new URLSearchParams(qs);
  const parts = pathPart.replace(/^\/+|\/+$/g, "").split("/");
  const method = req.method.toUpperCase();
  const body = await readBody(req.body);
  const userId = req.token?.startsWith("demo.") ? req.token.slice(5) : null;
  const me = userId ? d.users.find((u) => u._id === userId) : undefined;
  const [res, id, sub] = parts;

  const needUser = () => (me ? null : fail(401, "You are not logged in, please login to get access"));
  const needAdmin = () => needUser() ?? (me!.role === "admin" ? null : fail(403, "You are not allowed to access this route"));

  const result = (() => {
    switch (res) {
      case "products":
        return productsRoute();
      case "categories":
        return simpleRoute(d.categories, "category");
      case "brands":
        return simpleRoute(d.brands, "brand");
      case "reviews":
        return reviewsRoute();
      case "auth":
        return authRoute();
      case "users":
        return usersRoute();
      case "cart":
        return cartRoute();
      case "wishlist":
        return wishlistRoute();
      case "addresses":
        return addressesRoute();
      case "orders":
        return ordersRoute();
      default:
        return fail(404, `Can't find this route: ${req.url}`);
    }
  })();
  save();
  return result;

  function productsRoute(): MockResponse {
    if (method === "GET" && !id) {
      let list = d.products;
      const cats = multi(q, "category");
      const brands = multi(q, "brand");
      if (cats.length) list = list.filter((p) => cats.includes(p.category));
      if (brands.length) list = list.filter((p) => brands.includes(p.brand));
      const gte = q.get("price[gte]");
      const lte = q.get("price[lte]");
      if (gte) list = list.filter((p) => (p.priceAfterDiscount ?? p.price) >= Number(gte));
      if (lte) list = list.filter((p) => (p.priceAfterDiscount ?? p.price) <= Number(lte));
      const kw = q.get("keyword")?.trim().toLowerCase();
      if (kw) list = list.filter((p) => p.title.toLowerCase().includes(kw) || p.description.toLowerCase().includes(kw));
      return ok(paginate(sortBy(list, q.get("sort")), q));
    }
    if (method === "GET") {
      const p = d.products.find((x) => x._id === id);
      return p ? ok({ data: { ...p, reviews: d.reviews.filter((r) => r.product === id) } }) : fail(404, `No document for this id ${id}`);
    }
    const guard = needAdmin();
    if (guard) return guard;
    if (method === "POST") {
      const p = {
        _id: newId(),
        title: body.title,
        slug: slug(String(body.title || "")),
        description: body.description ?? "",
        quantity: Number(body.quantity) || 0,
        sold: Number(body.sold) || 0,
        price: Number(body.price) || 0,
        priceAfterDiscount: body.priceAfterDiscount ? Number(body.priceAfterDiscount) : undefined,
        availableColors: body.availableColors ?? [],
        imageCover: body.imageCover || "",
        images: (body.images ?? []).filter(Boolean),
        category: body.category,
        subcategory: [],
        brand: body.brand,
        ratingsAverage: 0,
        ratingsQuantity: 0,
        createdAt: new Date().toISOString(),
      };
      d.products.unshift(p);
      return ok({ data: p }, 201);
    }
    const p = d.products.find((x) => x._id === id);
    if (!p) return fail(404, `No document found for this id: ${id}`);
    if (method === "PUT") {
      for (const [k, v] of Object.entries(body)) {
        if (v === "" || v === undefined) continue;
        p[k] = ["price", "priceAfterDiscount", "quantity", "sold"].includes(k) ? Number(v) : v;
      }
      return ok({ data: p });
    }
    if (method === "DELETE") {
      d.products = d.products.filter((x) => x._id !== id);
      return ok(undefined, 204);
    }
    return fail(405, "Method not allowed");
  }

  function simpleRoute(list: Doc[], label: string): MockResponse {
    const key = label === "category" ? "categories" : "brands";
    if (method === "GET" && !id) {
      const kw = q.get("keyword")?.toLowerCase();
      const items = kw ? list.filter((x) => x.name.toLowerCase().includes(kw)) : list;
      return ok(paginate(items, q));
    }
    if (method === "GET") {
      const item = list.find((x) => x._id === id);
      return item ? ok({ data: item, ...item }) : fail(404, `No ${label} for this id ${id}`);
    }
    const guard = needAdmin();
    if (guard) return guard;
    if (method === "POST") {
      const item = { _id: newId(), name: body.name, slug: slug(String(body.name || "")), image: body.image || "" };
      d[key].unshift(item);
      return ok({ data: item }, 201);
    }
    const item = list.find((x) => x._id === id);
    if (!item) return fail(404, `No ${label} for this id ${id}`);
    if (method === "PUT") {
      if (body.name) {
        item.name = body.name;
        item.slug = slug(body.name);
      }
      if (body.image) item.image = body.image;
      return ok({ data: item });
    }
    if (method === "DELETE") {
      d[key] = list.filter((x) => x._id !== id);
      return ok(undefined, 204);
    }
    return fail(405, "Method not allowed");
  }

  function reviewsRoute(): MockResponse {
    if (method === "GET") {
      const product = q.get("product");
      const list = d.reviews
        .filter((r) => !product || r.product === product)
        .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
      return ok(paginate(list, q));
    }
    if (method === "POST") {
      const guard = needUser();
      if (guard) return guard;
      const productId = body.product;
      if (d.reviews.some((r) => r.product === productId && r.user._id === me!._id))
        return fail(400, "You already created a review before");
      const r = {
        _id: newId(),
        review: body.review ?? body.title ?? "",
        rating: Number(body.rating) || 5,
        user: { _id: me!._id, name: me!.name },
        product: productId,
        createdAt: new Date().toISOString(),
      };
      d.reviews.push(r);
      refreshRating(d, productId);
      return ok({ data: r }, 201);
    }
    return fail(405, "Method not allowed");
  }

  function authRoute(): MockResponse {
    if (id === "signup") {
      const email = String(body.email || "").toLowerCase();
      if (!body.name || !email || !body.password) return fail(400, "Name, email and password are required");
      if (d.users.some((u) => u.email === email)) return fail(400, "E-mail already in use");
      const u = { _id: newId(), name: body.name, email, phone: body.phone ?? "", password: body.password, role: "user", active: true, wishlist: [], addresses: [] };
      d.users.push(u);
      return ok({ data: publicUser(u), token: `demo.${u._id}` }, 201);
    }
    if (id === "login") {
      const email = String(body.email || "").toLowerCase();
      const u = d.users.find((x) => x.email === email);
      if (!u || u.password !== body.password) return fail(401, "Incorrect email or password");
      return ok({ data: publicUser(u), token: `demo.${u._id}` });
    }
    if (id === "forgotPasswords") return ok({ status: "Success", message: "Reset code sent to email" });
    if (id === "verifyResetCode") return ok({ status: "Success" });
    if (id === "resetPassword") return fail(400, "Password reset is disabled in the demo");
    return fail(404, "Route not found");
  }

  function usersRoute(): MockResponse {
    const guard = needUser();
    if (guard) return guard;
    if (id === "getMe") return ok({ data: publicUser(me!) });
    if (id === "updateMe" && method === "PUT") {
      for (const k of ["name", "email", "phone"]) if (body[k]) me![k] = body[k];
      if (body.username) me!.name = body.username;
      return ok({ data: publicUser(me!) });
    }
    if (id === "changeMyPassword" && method === "PUT") {
      if (body.currentPassword !== me!.password) return fail(400, "Incorrect current password");
      if (body.password !== body.passwordConfirm) return fail(400, "Password confirmation incorrect");
      me!.password = body.password;
      return ok({ data: publicUser(me!), token: `demo.${me!._id}` });
    }
    const adminGuard = needAdmin();
    if (adminGuard) return adminGuard;
    if (!id && method === "GET") return ok(paginate(d.users.map(publicUser), q));
    return fail(404, "Route not found");
  }

  function myCart() {
    let cart = d.carts.find((c) => c.cartOwner === me!._id);
    if (!cart) {
      cart = { _id: newId(), cartOwner: me!._id, products: [], totalCartPrice: 0 };
      d.carts.push(cart);
    }
    return cart;
  }

  function cartRoute(): MockResponse {
    const guard = needUser();
    if (guard) return guard;
    const cart = myCart();
    const reply = (extra: Doc = {}) => ok({ status: "success", numOfCartItems: cart.products.length, ...extra, data: cartView(d, cart) });
    if (method === "GET") return reply();
    if (method === "POST") {
      const p = d.products.find((x) => x._id === body.productId);
      if (!p) return fail(404, "Product not found");
      const color = body.color ?? "";
      const line = cart.products.find((it: Doc) => it.product === p._id && it.color === color);
      if (line) line.count += 1;
      else cart.products.push({ _id: newId(), product: p._id, count: 1, color, price: p.price, priceAfterDiscount: p.priceAfterDiscount });
      recalc(cart);
      return reply({ message: "Product added successfully to your cart" });
    }
    if (method === "PUT" && id === "applyCoupon") {
      const c = d.coupons.find((x) => x.name.toLowerCase() === String(body.couponName || "").toLowerCase());
      if (!c) return fail(400, "Coupon is invalid or has expired");
      recalc(cart);
      cart.totalAfterDiscount = +(cart.totalCartPrice * (1 - c.discount / 100)).toFixed(2);
      cart.coupon = c.name;
      return reply({ coupon: c.name });
    }
    if (method === "PUT" && id) {
      const line = cart.products.find((it: Doc) => it._id === id);
      if (!line) return fail(404, `No Product Cart item found for this id: ${id}`);
      line.count = Math.max(1, Number(body.count) || 1);
      recalc(cart);
      return reply();
    }
    if (method === "DELETE" && id) {
      cart.products = cart.products.filter((it: Doc) => it._id !== id);
      recalc(cart);
      return reply();
    }
    if (method === "DELETE") {
      cart.products = [];
      recalc(cart);
      return ok(undefined, 204);
    }
    return fail(405, "Method not allowed");
  }

  function wishlistRoute(): MockResponse {
    const guard = needUser();
    if (guard) return guard;
    if (method === "GET") {
      return ok({ status: "success", results: me!.wishlist.length, data: me!.wishlist.map((pid: string) => d.products.find((p) => p._id === pid)).filter(Boolean) });
    }
    if (method === "POST") {
      if (!me!.wishlist.includes(body.productId)) me!.wishlist.push(body.productId);
      return ok({ status: "success", message: "Product added successfully to your wishlist", data: me!.wishlist });
    }
    if (method === "DELETE") {
      me!.wishlist = me!.wishlist.filter((pid: string) => pid !== id);
      return ok({ status: "success", message: "Product removed from your wishlist", data: me!.wishlist });
    }
    return fail(405, "Method not allowed");
  }

  function addressesRoute(): MockResponse {
    const guard = needUser();
    if (guard) return guard;
    const list: Doc[] = me!.addresses;
    if (method === "GET" && !id) return ok({ status: "success", results: list.length, data: list });
    if (method === "GET") return ok({ status: "success", data: list.find((a) => a._id === id) });
    if (method === "POST") {
      list.push({ _id: newId(), ...body });
      return ok({ status: "success", message: "Address added successfully", data: list });
    }
    const a = list.find((x) => x._id === id);
    if (!a) return fail(404, "Address not found");
    if (method === "PUT") {
      for (const k of ["alias", "details", "phone", "city", "postalCode"]) if (body[k]) a[k] = body[k];
      return ok({ status: "success", message: "Address updated successfully", data: a });
    }
    if (method === "DELETE") {
      me!.addresses = list.filter((x) => x._id !== id);
      return ok({ status: "success", message: "Address removed successfully", data: me!.addresses });
    }
    return fail(405, "Method not allowed");
  }

  function ordersRoute(): MockResponse {
    const guard = needUser();
    if (guard) return guard;
    const isAdmin = me!.role === "admin";
    if (method === "GET" && !id) {
      const mine = d.orders
        .filter((o) => isAdmin || o.user === me!._id)
        .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
      const page = paginate(mine, q, 10);
      return ok({
        status: "success",
        results: page.data.length,
        paginationResult: { ...page.paginationResult, nextPage: page.paginationResult.nextPage ?? null },
        data: page.data.map((o) => orderView(d, o)),
      });
    }
    if (method === "GET" && id === "checkout-session") {
      // no Stripe in the demo: place the order as paid by card
      return placeOrder(sub, "card");
    }
    if (method === "GET") {
      const o = d.orders.find((x) => x._id === id);
      if (!o || (!isAdmin && o.user !== me!._id)) return fail(404, "No order found with that ID");
      return ok({ status: "success", data: orderView(d, o) });
    }
    if (method === "POST" && id) return placeOrder(id, "cash");
    if (method === "PUT" && id && sub) {
      const adminGuard = needAdmin();
      if (adminGuard) return adminGuard;
      const o = d.orders.find((x) => x._id === id);
      if (!o) return fail(404, "No order found with that ID");
      const now = new Date().toISOString();
      if (sub === "pay") Object.assign(o, { isPaid: true, paidAt: now });
      if (sub === "notpaid") Object.assign(o, { isPaid: false, paidAt: undefined });
      if (sub === "deliver") Object.assign(o, { isDelivered: true, deliveredAt: now });
      if (sub === "notdelivered") Object.assign(o, { isDelivered: false, deliveredAt: undefined });
      o.updatedAt = now;
      return ok({ status: "Success", data: orderView(d, o) });
    }
    return fail(405, "Method not allowed");
  }

  function placeOrder(cartId: string, type: "cash" | "card"): MockResponse {
    const cart = d.carts.find((c) => c._id === cartId && c.cartOwner === me!._id);
    if (!cart || !cart.products.length) return fail(404, "There is no cart for this user");
    const now = new Date().toISOString();
    const order = {
      _id: newId(),
      user: me!._id,
      cartItems: structuredClone(cart.products),
      shippingAddress: body.shippingAddress ?? body,
      taxPrice: 0,
      shippingPrice: 0,
      totalOrderPrice: cart.totalAfterDiscount ?? cart.totalCartPrice,
      paymentMethodType: type,
      isPaid: type === "card",
      paidAt: type === "card" ? now : undefined,
      isDelivered: false,
      createdAt: now,
      updatedAt: now,
    };
    d.orders.push(order);
    for (const it of cart.products) {
      const p = d.products.find((x) => x._id === it.product);
      if (p) {
        p.quantity = Math.max(0, p.quantity - it.count);
        p.sold += it.count;
      }
    }
    cart.products = [];
    recalc(cart);
    if (type === "card") {
      return ok({ success: "success", session: { url: `/profile/order-history?placed=${order._id}` } });
    }
    return ok({ status: "success", data: orderView(d, order) }, 201);
  }
}
