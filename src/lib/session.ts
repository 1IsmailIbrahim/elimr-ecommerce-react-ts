import { useSyncExternalStore } from "react";

export interface SessionUser {
  _id: string;
  name: string;
  email: string;
  role: "user" | "admin";
  phone?: string;
}

const EVENT = "elimr:session";

function read(): SessionUser | null {
  try {
    const raw = localStorage.getItem("user");
    return raw && localStorage.getItem("token") ? (JSON.parse(raw) as SessionUser) : null;
  } catch {
    return null;
  }
}

let current = read();

function emit() {
  current = read();
  window.dispatchEvent(new Event(EVENT));
}

export function setSession(token: string, user: SessionUser) {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
  localStorage.setItem("userId", JSON.stringify(user._id));
  emit();
}

export function updateSessionUser(patch: Partial<SessionUser>) {
  if (!current) return;
  localStorage.setItem("user", JSON.stringify({ ...current, ...patch }));
  emit();
}

export function clearSession() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
  localStorage.removeItem("userId");
  emit();
}

function subscribe(cb: () => void) {
  const onStorage = () => {
    current = read();
    cb();
  };
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useSession() {
  const user = useSyncExternalStore(subscribe, () => current);
  return {
    user,
    isLoggedIn: !!user,
    isAdmin: user?.role === "admin",
    isCustomer: !!user && user.role !== "admin",
  };
}

export const initials = (name = "") =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("") || "U";
