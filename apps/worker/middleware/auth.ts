import { createMiddleware } from "hono/factory";
import { getCookie } from "hono/cookie";
import type { AuthContext } from "@tsuta/core";

export const sessions = new Map<string, { userId: string; username: string }>();

export const authMiddleware = createMiddleware<{ Variables: { auth: AuthContext } }>(
  async (c, next) => {
    const authHeader = c.req.header("Authorization");
    const cookieToken = getCookie(c, "token");
    const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : cookieToken;

    const auth: AuthContext = { isAuthenticated: false, token };

    if (token) {
      const session = sessions.get(token);
      if (session) {
        auth.isAuthenticated = true;
        auth.userId = session.userId;
      }
    }

    c.set("auth", auth);
    await next();
  },
);

export const requireAuth = createMiddleware<{ Variables: { auth: AuthContext } }>(
  async (c, next) => {
    const auth = c.get("auth");
    if (!auth.isAuthenticated) {
      return c.json({ error: "Unauthorized" }, 401);
    }
    await next();
  },
);

export default authMiddleware;
