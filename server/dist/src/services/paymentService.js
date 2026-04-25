"use strict";
// server/src/services/paymentService.ts
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.paymentService = exports.PaymentService = void 0;
const stripe_1 = __importDefault(require("stripe"));
const prisma_1 = __importDefault(require("../../prisma"));
const logger_1 = __importDefault(require("../utils/logger"));
const stripe = new stripe_1.default(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2022-11-15",
});
class PaymentService {
    /**
     * Create a Stripe checkout session for subscription
     */
    async createCheckoutSession(userId, priceId, tier) {
        try {
            // Get user email
            const user = await prisma_1.default.user.findUnique({
                where: { id: userId },
            });
            if (!user) {
                throw new Error("User not found");
            }
            // Create checkout session
            const session = await stripe.checkout.sessions.create({
                customer_email: user.email,
                line_items: [
                    {
                        price: priceId,
                        quantity: 1,
                    },
                ],
                mode: "subscription",
                success_url: `${process.env.FRONTEND_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
                cancel_url: `${process.env.FRONTEND_URL}/payment/canceled`,
                metadata: {
                    userId,
                    tier,
                },
            });
            logger_1.default.info(`Checkout session created: ${session.id} for user: ${userId}`);
            return {
                sessionId: session.id,
                clientSecret: session.client_secret,
                url: session.url,
            };
        }
        catch (error) {
            logger_1.default.error("Error creating checkout session:", error);
            throw error;
        }
    }
    /**
     * Handle successful payment (webhook)
     */
    async handleSuccessfulPayment(sessionId, tier) {
        try {
            const session = await stripe.checkout.sessions.retrieve(sessionId);
            if (session.payment_status !== "paid") {
                throw new Error("Payment not completed");
            }
            const userId = session.metadata?.userId;
            if (!userId) {
                throw new Error("User ID not found in session");
            }
            // Calculate expiry date based on tier
            const expiryDate = new Date();
            expiryDate.setMonth(expiryDate.getMonth() + 1); // 1 month default
            // Create subscription record
            const subscription = await prisma_1.default.subscription.create({
                data: {
                    userId,
                    tier,
                    status: "active",
                    expiresAt: expiryDate,
                    stripeSessionId: sessionId,
                    stripeCustomerId: session.customer,
                },
            });
            // Create payment record
            await prisma_1.default.payment.create({
                data: {
                    userId,
                    stripeSessionId: sessionId,
                    amount: Math.round((session.amount_total || 0) / 100), // Convert cents to dollars
                    currency: session.currency || "inr",
                    status: "completed",
                    paymentMethod: "stripe",
                },
            });
            logger_1.default.info(`Payment successful for user: ${userId}, tier: ${tier}`);
            return subscription;
        }
        catch (error) {
            logger_1.default.error("Error handling successful payment:", error);
            throw error;
        }
    }
    /**
     * Get subscription details for user
     */
    async getUserSubscription(userId) {
        try {
            const subscription = await prisma_1.default.subscription.findFirst({
                where: {
                    userId,
                    status: "active",
                },
                orderBy: {
                    createdAt: "desc",
                },
            });
            return subscription;
        }
        catch (error) {
            logger_1.default.error("Error getting user subscription:", error);
            throw error;
        }
    }
    /**
     * Cancel subscription
     */
    async cancelSubscription(userId) {
        try {
            const subscription = await prisma_1.default.subscription.findFirst({
                where: {
                    userId,
                    status: "active",
                },
            });
            if (!subscription) {
                throw new Error("No active subscription found");
            }
            // Update subscription status
            const updatedSub = await prisma_1.default.subscription.update({
                where: { id: subscription.id },
                data: {
                    status: "canceled",
                    canceledAt: new Date(),
                },
            });
            logger_1.default.info(`Subscription canceled for user: ${userId}`);
            return updatedSub;
        }
        catch (error) {
            logger_1.default.error("Error canceling subscription:", error);
            throw error;
        }
    }
    /**
     * Get payment history for user
     */
    async getPaymentHistory(userId, limit = 10) {
        try {
            const payments = await prisma_1.default.payment.findMany({
                where: { userId },
                orderBy: { createdAt: "desc" },
                take: limit,
            });
            return payments;
        }
        catch (error) {
            logger_1.default.error("Error getting payment history:", error);
            throw error;
        }
    }
    /**
     * Upgrade subscription tier
     */
    async upgradeSubscription(userId, newTier) {
        try {
            const currentSub = await prisma_1.default.subscription.findFirst({
                where: {
                    userId,
                    status: "active",
                },
            });
            if (!currentSub) {
                throw new Error("No active subscription to upgrade");
            }
            // Update to new tier
            const updated = await prisma_1.default.subscription.update({
                where: { id: currentSub.id },
                data: {
                    tier: newTier,
                },
            });
            logger_1.default.info(`Subscription upgraded for user: ${userId} to tier: ${newTier}`);
            return updated;
        }
        catch (error) {
            logger_1.default.error("Error upgrading subscription:", error);
            throw error;
        }
    }
    /**
     * Verify webhook signature from Stripe
     */
    verifyWebhookSignature(body, signature) {
        try {
            const event = stripe.webhooks.constructEvent(body, signature, process.env.STRIPE_WEBHOOK_SECRET || "");
            return event;
        }
        catch (error) {
            logger_1.default.error("Webhook signature verification failed:", error);
            throw error;
        }
    }
    /**
     * Check if user has premium access
     */
    async hasPremiumAccess(userId) {
        try {
            const subscription = await this.getUserSubscription(userId);
            return Boolean(subscription && subscription.status === "active");
        }
        catch (error) {
            logger_1.default.error("Error checking premium access:", error);
            return false;
        }
    }
    /**
     * Get subscription details by tier
     */
    getSubscriptionTiers() {
        return {
            basic: {
                id: "basic",
                name: "Basic",
                price: 299,
                currency: "INR",
                features: [
                    "Student Dashboard",
                    "Progress Tracking",
                    "Basic Reports",
                    "Email Support",
                ],
                interval: "month",
            },
            premium: {
                id: "premium",
                name: "Premium",
                price: 599,
                currency: "INR",
                features: [
                    "All Basic features",
                    "AI Coaching",
                    "Advanced Reports",
                    "Parent Dashboard",
                    "Priority Support",
                    "Counselor Access",
                ],
                interval: "month",
            },
            enterprise: {
                id: "enterprise",
                name: "Enterprise",
                price: 1999,
                currency: "INR",
                features: [
                    "All Premium features",
                    "School Dashboard",
                    "Unlimited Counselors",
                    "API Access",
                    "Dedicated Support",
                    "Custom Integration",
                ],
                interval: "month",
            },
        };
    }
}
exports.PaymentService = PaymentService;
exports.paymentService = new PaymentService();
//# sourceMappingURL=paymentService.js.map