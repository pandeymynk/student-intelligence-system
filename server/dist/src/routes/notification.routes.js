"use strict";
// server/src/routes/notification.routes.ts
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const NotificationService_1 = require("../services/NotificationService");
const router = (0, express_1.Router)();
// Get user notifications
router.get("/", auth_1.requireAuth, async (req, res) => {
    try {
        const userId = req.user?.id;
        const limit = parseInt(req.query.limit) || 20;
        if (!userId) {
            return res.status(400).json({ error: "User ID not found" });
        }
        const notifications = await NotificationService_1.notificationService.getUserNotifications(userId, limit);
        res.json({
            success: true,
            data: notifications,
            count: notifications.length,
        });
    }
    catch (error) {
        console.error("Error fetching notifications:", error);
        res.status(500).json({ error: "Failed to fetch notifications" });
    }
});
// Mark notification as read
router.put("/:notificationId/read", auth_1.requireAuth, async (req, res) => {
    try {
        const { notificationId } = req.params;
        await NotificationService_1.notificationService.markAsRead(notificationId);
        res.json({ success: true, message: "Notification marked as read" });
    }
    catch (error) {
        console.error("Error marking notification as read:", error);
        res.status(500).json({ error: "Failed to mark notification as read" });
    }
});
// Mark all notifications as read
router.put("/read/all", auth_1.requireAuth, async (req, res) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(400).json({ error: "User ID not found" });
        }
        await NotificationService_1.notificationService.markAllAsRead(userId);
        res.json({ success: true, message: "All notifications marked as read" });
    }
    catch (error) {
        console.error("Error marking all notifications as read:", error);
        res.status(500).json({ error: "Failed to mark notifications as read" });
    }
});
// Notification preferences (email settings)
router.get("/preferences", auth_1.requireAuth, async (req, res) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(400).json({ error: "User ID not found" });
        }
        // In production, fetch from database
        const preferences = {
            lowScoreAlerts: true,
            achievementNotifications: true,
            sessionReminders: true,
            weeklyReports: true,
            behavioralAlerts: false,
            emailNotifications: true,
            pushNotifications: true,
        };
        res.json({ success: true, data: preferences });
    }
    catch (error) {
        console.error("Error fetching preferences:", error);
        res.status(500).json({ error: "Failed to fetch preferences" });
    }
});
// Update notification preferences
router.put("/preferences", auth_1.requireAuth, async (req, res) => {
    try {
        const userId = req.user?.id;
        const preferences = req.body;
        if (!userId) {
            return res.status(400).json({ error: "User ID not found" });
        }
        // In production, save to database
        // await userRepository.updateNotificationPreferences(userId, preferences);
        res.json({
            success: true,
            message: "Preferences updated",
            data: preferences,
        });
    }
    catch (error) {
        console.error("Error updating preferences:", error);
        res.status(500).json({ error: "Failed to update preferences" });
    }
});
exports.default = router;
//# sourceMappingURL=notification.routes.js.map