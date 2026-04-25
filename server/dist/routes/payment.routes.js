"use strict";
// server/src/routes/payment.routes.ts
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const paymentService_1 = require("../services/paymentService");
const logger_1 = __importDefault(require("../utils/logger"));
const router = (0, express_1.Router)();
/**
 * GET /payments/subscription-tiers
 * Get available subscription tiers
 */
router.get("/subscription-tiers", (req, res) => {
    try {
        const tiers = paymentService_1.paymentService.getSubscriptionTiers();
        res.json({
            success: true,
            data: tiers,
        });
    }
    catch (error) {
        logger_1.default.error("Error getting subscription tiers:", error);
        res.status(500).json({
            success: false,
            error: "Failed to get subscription tiers",
        });
    }
});
/**
 * GET /payments/subscription
 * Get current subscription for logged-in user
 */
router.get("/subscription", auth_1.requireAuth, async (req, res) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({
                success: false,
                error: "User not authenticated",
            });
        }
        const subscription = await paymentService_1.paymentService.getUserSubscription(userId);
        res.json({
            success: true,
            data: subscription || null,
        });
    }
    catch (error) {
        logger_1.default.error("Error getting subscription:", error);
        res.status(500).json({
            success: false,
            error: "Failed to get subscription",
        });
    }
});
/**
 * POST /payments/checkout
 * Create checkout session for subscription
 */
router.post("/checkout", auth_1.requireAuth, async (req, res) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({
                success: false,
                error: "User not authenticated",
            });
        }
        const { tier, priceId } = req.body;
        if (!tier || !priceId) {
            return res.status(400).json({
                success: false,
                error: "Tier and priceId are required",
            });
        }
        const session = await paymentService_1.paymentService.createCheckoutSession(userId, priceId, tier);
        res.json({
            success: true,
            data: session,
        });
    }
    catch (error) {
        logger_1.default.error("Error creating checkout session:", error);
        res.status(500).json({
            success: false,
            error: "Failed to create checkout session",
        });
    }
});
/**
 * POST /payments/webhook
 * Handle Stripe webhook events
 */
router.post("/webhook", async (req, res) => {
    try {
        const signature = req.headers["stripe-signature"];
        const event = paymentService_1.paymentService.verifyWebhookSignature(req.body, signature);
        switch (event.type) {
            case "checkout.session.completed":
                const sessionData = event.data.object;
                const { userId, tier } = sessionData.metadata;
                await paymentService_1.paymentService.handleSuccessfulPayment(sessionData.id, tier);
                logger_1.default.info(`Payment completed for user: ${userId}`);
                break;
            case "customer.subscription.updated":
                logger_1.default.info("Subscription updated");
                break;
            case "customer.subscription.deleted":
                logger_1.default.info("Subscription deleted");
                break;
        }
        res.json({ received: true });
    }
    catch (error) {
        logger_1.default.error("Webhook error:", error);
        res.status(400).json({ error: "Webhook processing failed" });
    }
});
/**
 * GET /payments/success
 * Handle successful payment redirect
 */
router.get("/success", auth_1.requireAuth, async (req, res) => {
    try {
        const { session_id } = req.query;
        if (!session_id) {
            return res.status(400).json({
                success: false,
                error: "Session ID is required",
            });
        }
        const subscription = await paymentService_1.paymentService.getUserSubscription(req.user?.id || "");
        if (subscription?.status === "active") {
            return res.json({
                success: true,
                data: {
                    message: "Payment successful",
                    subscription,
                },
            });
        }
        res.status(400).json({
            success: false,
            error: "Payment verification failed",
        });
    }
    catch (error) {
        logger_1.default.error("Error in payment success handler:", error);
        res.status(500).json({
            success: false,
            error: "Failed to verify payment",
        });
    }
});
/**
 * GET /payments/history
 * Get payment history for logged-in user
 */
router.get("/history", auth_1.requireAuth, async (req, res) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({
                success: false,
                error: "User not authenticated",
            });
        }
        const limit = Math.min(parseInt(req.query.limit) || 10, 100);
        const payments = await paymentService_1.paymentService.getPaymentHistory(userId, limit);
        res.json({
            success: true,
            data: payments,
            count: payments.length,
        });
    }
    catch (error) {
        logger_1.default.error("Error getting payment history:", error);
        res.status(500).json({
            success: false,
            error: "Failed to get payment history",
        });
    }
});
/**
 * POST /payments/upgrade
 * Upgrade subscription tier
 */
router.post("/upgrade", auth_1.requireAuth, async (req, res) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({
                success: false,
                error: "User not authenticated",
            });
        }
        const { newTier } = req.body;
        if (!newTier) {
            return res.status(400).json({
                success: false,
                error: "New tier is required",
            });
        }
        const updated = await paymentService_1.paymentService.upgradeSubscription(userId, newTier);
        res.json({
            success: true,
            data: updated,
        });
    }
    catch (error) {
        logger_1.default.error("Error upgrading subscription:", error);
        res.status(500).json({
            success: false,
            error: "Failed to upgrade subscription",
        });
    }
});
/**
 * POST /payments/cancel
 * Cancel subscription
 */
router.post("/cancel", auth_1.requireAuth, async (req, res) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({
                success: false,
                error: "User not authenticated",
            });
        }
        const canceled = await paymentService_1.paymentService.cancelSubscription(userId);
        res.json({
            success: true,
            data: canceled,
        });
    }
    catch (error) {
        logger_1.default.error("Error canceling subscription:", error);
        res.status(500).json({
            success: false,
            error: "Failed to cancel subscription",
        });
    }
});
/**
 * GET /payments/premium-access
 * Check if user has premium access
 */
router.get("/premium-access", auth_1.requireAuth, async (req, res) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({
                success: false,
                error: "User not authenticated",
            });
        }
        const hasPremium = await paymentService_1.paymentService.hasPremiumAccess(userId);
        res.json({
            success: true,
            data: {
                hasPremium,
            },
        });
    }
    catch (error) {
        logger_1.default.error("Error checking premium access:", error);
        res.status(500).json({
            success: false,
            error: "Failed to check premium access",
        });
    }
});
exports.default = router;
//# sourceMappingURL=payment.routes.js.map