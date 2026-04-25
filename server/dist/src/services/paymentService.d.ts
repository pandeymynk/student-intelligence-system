export declare class PaymentService {
    /**
     * Create a Stripe checkout session for subscription
     */
    createCheckoutSession(userId: string, priceId: string, tier: "basic" | "premium" | "enterprise"): Promise<{
        sessionId: string;
        clientSecret: any;
        url: string;
    }>;
    /**
     * Handle successful payment (webhook)
     */
    handleSuccessfulPayment(sessionId: string, tier: "basic" | "premium" | "enterprise"): Promise<any>;
    /**
     * Get subscription details for user
     */
    getUserSubscription(userId: string): Promise<any>;
    /**
     * Cancel subscription
     */
    cancelSubscription(userId: string): Promise<any>;
    /**
     * Get payment history for user
     */
    getPaymentHistory(userId: string, limit?: number): Promise<any>;
    /**
     * Upgrade subscription tier
     */
    upgradeSubscription(userId: string, newTier: "basic" | "premium" | "enterprise"): Promise<any>;
    /**
     * Verify webhook signature from Stripe
     */
    verifyWebhookSignature(body: string, signature: string): any;
    /**
     * Check if user has premium access
     */
    hasPremiumAccess(userId: string): Promise<boolean>;
    /**
     * Get subscription details by tier
     */
    getSubscriptionTiers(): {
        basic: {
            id: string;
            name: string;
            price: number;
            currency: string;
            features: string[];
            interval: string;
        };
        premium: {
            id: string;
            name: string;
            price: number;
            currency: string;
            features: string[];
            interval: string;
        };
        enterprise: {
            id: string;
            name: string;
            price: number;
            currency: string;
            features: string[];
            interval: string;
        };
    };
}
export declare const paymentService: PaymentService;
//# sourceMappingURL=paymentService.d.ts.map