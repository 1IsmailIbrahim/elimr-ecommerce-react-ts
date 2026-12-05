import {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
  fetchBaseQuery,
} from "@reduxjs/toolkit/query/react";
import { handle } from "@/mock/server";

const API_URL = import.meta.env.VITE_API_URL as string | undefined;

export const isDemo = !API_URL;

const withAuth = (headers: Headers) => {
  const token = localStorage.getItem("token");
  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }
  return headers;
};

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

const mockBaseQuery =
  (prefix: string): BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> =>
  async (args) => {
    const req = typeof args === "string" ? { url: args } : args;
    const params = req.params
      ? "?" + new URLSearchParams(req.params as Record<string, string>).toString()
      : "";
    await wait(180 + Math.random() * 220);
    const res = await handle({
      url: `${prefix}${req.url}${params}`,
      method: req.method ?? "GET",
      body: req.body,
      token: localStorage.getItem("token"),
    });
    if (res.status >= 400) return { error: { status: res.status, data: res.data } };
    return { data: res.data ?? null };
  };

export const baseQuery = (prefix = "") =>
  API_URL
    ? fetchBaseQuery({ baseUrl: `${API_URL}${prefix}`, prepareHeaders: withAuth })
    : mockBaseQuery(prefix);
