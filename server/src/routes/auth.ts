import express, { Router, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { requireAuth } from "../middleware/auth";

const router = Router();

const inferRoleFromEmail = (email: string): string => {
  const n = email.toLowerCase();
  if (n.includes("admin")) return "ADMIN";
  if (n.includes("school")) return "SCHOOL";
  if (n.includes("parent")) return "PARENT";
  if (n.includes("counselor")) return "COUNSELOR";
  return "STUDENT";
};

const inferSchoolId = (role: string): string | undefined =>
  role === "ADMIN" || role === "SCHOOL" ? "school_demo_1" : undefined;

const inferName = (email: string) => {
  const local = email.split("@")[0] || "user";
  const cleaned = local.replace(/[._\-\d]+/g, " ").trim();
  const parts = cleaned.split(" ").filter(Boolean);
  const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
  return { firstName: cap(parts[0] || local), lastName: cap(parts[1] || "") };
};

const generateToken = (user: {
  id: string; email: string; role: string;
  schoolId?: string; firstName?: string; lastName?: string;
}) => {
  const secret = process.env.JWT_SECRET || "your-secret-key";
  return jwt.sign(
    { userId: user.id, email: user.email, role: user.role, schoolId: user.schoolId, firstName: user.firstName, lastName: user.lastName },
    secret,
    { expiresIn: "24h" },
  );
};

const ok = <T>(res: Response, data: T, status = 200) =>
  res.status(status).json({ success: true, statusCode: status, data, timestamp: new Date().toISOString() });

const fail = (res: Response, msg: string, status = 500) =>
  res.status(status).json({ success: false, statusCode: status, error: msg, timestamp: new Date().toISOString() });

// POST /auth/login
router.post("/login", (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return fail(res, "Email and password are required", 400);

    const role = inferRoleFromEmail(email);
    const schoolId = inferSchoolId(role);
    const { firstName, lastName } = inferName(email);

    const user = { id: `user_${Buffer.from(email).toString("base64").slice(0, 12)}`, email, phone: "", role, firstName, lastName, schoolId };
    const token = generateToken(user);

    ok(res, { token, user: { id: user.id, email, phone: "", role, firstName, lastName, schoolId } });
  } catch (err: any) {
    fail(res, err.message || "Login failed");
  }
});

// POST /auth/signup
router.post("/signup", (req: Request, res: Response) => {
  try {
    const { email, password, phone, role: bodyRole } = req.body;
    if (!email || !password) return fail(res, "Email and password are required", 400);

    const role = bodyRole || inferRoleFromEmail(email);
    const schoolId = inferSchoolId(role);
    const { firstName, lastName } = inferName(email);

    const user = { id: `user_${Buffer.from(email).toString("base64").slice(0, 12)}`, email, phone: phone || "", role, firstName, lastName, schoolId };
    const token = generateToken(user);

    ok(res, { token, user: { id: user.id, email, phone: phone || "", role, firstName, lastName, schoolId } }, 201);
  } catch (err: any) {
    fail(res, err.message || "Signup failed");
  }
});

// GET /auth/me  — derives everything from the verified JWT, no DB lookup needed
router.get("/me", requireAuth, (req: any, res: Response) => {
  try {
    const { id, email, role, schoolId, firstName, lastName } = req.user;
    const name = firstName ? { firstName, lastName: lastName || "" } : inferName(email);
    ok(res, { id, email, phone: "", role, schoolId, firstName: name.firstName, lastName: name.lastName });
  } catch (err: any) {
    fail(res, err.message || "Failed to get user");
  }
});

export default router;
