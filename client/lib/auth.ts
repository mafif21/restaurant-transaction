import { OWNER_AUTH_KEY, OWNER_PASSWORD, OWNER_USERNAME } from "@/lib/constants";

function isBrowser() {
  return typeof window !== "undefined";
}

export function loginOwner(username: string, password: string) {
  const isValid = username === OWNER_USERNAME && password === OWNER_PASSWORD;

  if (isValid && isBrowser()) {
    window.localStorage.setItem(
      OWNER_AUTH_KEY,
      JSON.stringify({
        username,
        loggedInAt: new Date().toISOString(),
      }),
    );
  }

  return isValid;
}

export function logoutOwner() {
  if (isBrowser()) {
    window.localStorage.removeItem(OWNER_AUTH_KEY);
  }
}

export function isOwnerAuthenticated() {
  if (!isBrowser()) {
    return false;
  }

  return Boolean(window.localStorage.getItem(OWNER_AUTH_KEY));
}
