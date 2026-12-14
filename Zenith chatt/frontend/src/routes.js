export function getScreenName(pathname, isAuthenticated) {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path.endsWith("/register.html") || path.endsWith("/register")) {
    return "register";
  }
  if (path.endsWith("/settings.html") || path.endsWith("/settings")) {
    return "settings";
  }
  if (path.endsWith("/login.html") || path.endsWith("/login")) return "login";
  if (
    path.endsWith("/index.html") ||
    path.endsWith("/dashboard")
  ) {
    return "dashboard";
  }
  if (path === "/") return isAuthenticated ? "dashboard" : "landing";
  return isAuthenticated ? "dashboard" : "login";
}
