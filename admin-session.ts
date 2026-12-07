const KEY = "atg-admin-pin";

export function readAdminPin() {
  if (typeof window === "undefined") return null;
  return window.sessionStorage.getItem(KEY);
}

export function writeAdminPin(pin: string) {
  window.sessionStorage.setItem(KEY, pin);
}

export function clearAdminPin() {
  window.sessionStorage.removeItem(KEY);
}
