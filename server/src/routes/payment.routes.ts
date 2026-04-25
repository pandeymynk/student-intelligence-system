import { Router, Request, Response } from "express";
import { requireAuth } from "../middleware/auth";
import { SUBSCRIPTION_TIERS } from "../utils/mockData";

interface AuthRequest extends Request {
  user?: { id: string; role: string };
}

const router = Router();

// In-memory subscription store (resets on server restart — fine for demo)
const userSubscriptions = new Map<
  string,
  { tier: string; status: string; startDate: string; endDate: string }
>();

router.get("/subscription-tiers", (_req: Request, res: Response) => {
  res.json({ success: true, data: SUBSCRIPTION_TIERS });
});

router.get("/subscription", requireAuth, (req: AuthRequest, res: any) => {
  const userId = req.user?.id;
  if (!userId)
    return res
      .status(401)
      .json({ success: false, error: "User not authenticated" });
  const sub = userSubscriptions.get(userId) || null;
  res.json({ success: true, data: sub });
});

router.post("/checkout", requireAuth, (req: AuthRequest, res: any) => {
  const userId = req.user?.id;
  if (!userId)
    return res
      .status(401)
      .json({ success: false, error: "User not authenticated" });
  const { tier, priceId } = req.body;
  if (!tier || !priceId)
    return res
      .status(400)
      .json({ success: false, error: "Tier and priceId are required" });
  // In demo mode return a mock checkout URL
  res.json({
    success: true,
    data: {
      sessionId: `demo_session_${Date.now()}`,
      url: `/payments/success?session_id=demo_session_${Date.now()}&tier=${tier}`,
    },
  });
});

router.post("/webhook", (_req: Request, res: Response) => {
  res.json({ received: true });
});

router.get("/success", requireAuth, (req: AuthRequest, res: any) => {
  const { session_id, tier } = req.query;
  if (!session_id)
    return res
      .status(400)
      .json({ success: false, error: "Session ID is required" });
  const userId = req.user?.id || "";
  const sub = {
    tier: (tier as string) || "basic",
    status: "active",
    startDate: new Date().toISOString(),
    endDate: new Date(Date.now() + 30 * 86400000).toISOString(),
  };
  userSubscriptions.set(userId, sub);
  res.json({
    success: true,
    data: { message: "Payment successful", subscription: sub },
  });
});

router.get("/history", requireAuth, (req: AuthRequest, res: any) => {
  const userId = req.user?.id;
  if (!userId)
    return res
      .status(401)
      .json({ success: false, error: "User not authenticated" });
  const sub = userSubscriptions.get(userId);
  const history = sub
    ? [
        {
          id: `pay_${userId}`,
          tier: sub.tier,
          amount: SUBSCRIPTION_TIERS.find((t) => t.id === sub.tier)?.price || 0,
          status: "paid",
          date: sub.startDate,
        },
      ]
    : [];
  res.json({ success: true, data: history, count: history.length });
});

router.post("/upgrade", requireAuth, (req: AuthRequest, res: any) => {
  const userId = req.user?.id;
  if (!userId)
    return res
      .status(401)
      .json({ success: false, error: "User not authenticated" });
  const { newTier } = req.body;
  if (!newTier)
    return res
      .status(400)
      .json({ success: false, error: "New tier is required" });
  const sub = {
    tier: newTier,
    status: "active",
    startDate: new Date().toISOString(),
    endDate: new Date(Date.now() + 30 * 86400000).toISOString(),
  };
  userSubscriptions.set(userId, sub);
  res.json({ success: true, data: sub });
});

router.post("/cancel", requireAuth, (req: AuthRequest, res: any) => {
  const userId = req.user?.id;
  if (!userId)
    return res
      .status(401)
      .json({ success: false, error: "User not authenticated" });
  const sub = userSubscriptions.get(userId);
  if (sub) {
    sub.status = "canceled";
    userSubscriptions.set(userId, sub);
  }
  res.json({ success: true, data: sub || null });
});

router.get("/premium-access", requireAuth, (req: AuthRequest, res: any) => {
  const userId = req.user?.id;
  if (!userId)
    return res
      .status(401)
      .json({ success: false, error: "User not authenticated" });
  const sub = userSubscriptions.get(userId);
  res.json({
    success: true,
    data: {
      hasPremium: sub?.status === "active" && sub.tier !== "basic",
    },
  });
});

export default router;
