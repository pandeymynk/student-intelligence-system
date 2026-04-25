import { Router } from "express";
import { requireAuth } from "../middleware/auth";
import { getMockNotifications } from "../utils/mockData";

const router = Router();

// In-memory read tracking (resets on server restart — fine for demo)
const readSet = new Set<string>();

router.get("/", requireAuth, (req: any, res) => {
  const limit = Math.min(parseInt(req.query.limit as string) || 20, 50);
  const userId = req.user?.id;
  if (!userId) return res.status(400).json({ error: "User ID not found" });
  const notifications = getMockNotifications(userId).slice(0, limit).map((n) => ({
    ...n, read: n.read || readSet.has(n.id),
  }));
  res.json({ success: true, data: notifications, count: notifications.length });
});

router.put("/:notificationId/read", requireAuth, (req: any, res) => {
  readSet.add(req.params.notificationId);
  res.json({ success: true, message: "Notification marked as read" });
});

router.put("/read/all", requireAuth, (req: any, res) => {
  const userId = req.user?.id;
  if (!userId) return res.status(400).json({ error: "User ID not found" });
  getMockNotifications(userId).forEach((n) => readSet.add(n.id));
  res.json({ success: true, message: "All notifications marked as read" });
});

router.get("/preferences", requireAuth, (_req, res) => {
  res.json({
    success: true,
    data: { lowScoreAlerts: true, achievementNotifications: true, sessionReminders: true, weeklyReports: true, behavioralAlerts: false, emailNotifications: true, pushNotifications: true },
  });
});

router.put("/preferences", requireAuth, (req: any, res) => {
  res.json({ success: true, message: "Preferences updated", data: req.body });
});

export default router;
