"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const auth_1 = require("../middleware/auth");
const router = (0, express_1.Router)();
// Mock user database in memory
const mockUsers = new Map();
const generateToken = (userId, email, role) => {
    const secret = process.env.JWT_SECRET || "your-secret-key";
    return jsonwebtoken_1.default.sign({ userId, email, role }, secret, { expiresIn: "24h" });
};
// Login endpoint
router.post("/login", (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                statusCode: 400,
                error: "Email and password are required",
                timestamp: new Date().toISOString(),
            });
        }
        // Mock: Check if user exists or create one
        let user = Array.from(mockUsers.values()).find((u) => u.email === email);
        if (!user) {
            // Create new user
            user = {
                id: `user_${Date.now()}`,
                email,
                phone: "",
                role: "STUDENT", // Default role
                createdAt: new Date(),
                isActive: true,
            };
            mockUsers.set(user.id, user);
        }
        const token = generateToken(user.id, user.email, user.role);
        const response = {
            success: true,
            statusCode: 200,
            data: {
                token,
                user: {
                    id: user.id,
                    email: user.email,
                    phone: user.phone,
                    role: user.role,
                },
            },
            timestamp: new Date().toISOString(),
        };
        res.status(200).json(response);
    }
    catch (error) {
        res.status(error.statusCode || 500).json({
            success: false,
            statusCode: error.statusCode || 500,
            error: error.message || "Login failed",
            timestamp: new Date().toISOString(),
        });
    }
});
// Signup endpoint
router.post("/signup", (req, res) => {
    try {
        const { email, password, phone, role } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                success: false,
                statusCode: 400,
                error: "Email and password are required",
                timestamp: new Date().toISOString(),
            });
        }
        // Mock: Check if user already exists
        let user = Array.from(mockUsers.values()).find((u) => u.email === email);
        if (user) {
            return res.status(409).json({
                success: false,
                statusCode: 409,
                error: "User already exists",
                timestamp: new Date().toISOString(),
            });
        }
        // Create new user
        user = {
            id: `user_${Date.now()}`,
            email,
            phone: phone || "",
            role: role || "STUDENT",
            createdAt: new Date(),
            isActive: true,
        };
        mockUsers.set(user.id, user);
        const token = generateToken(user.id, user.email, user.role);
        const response = {
            success: true,
            statusCode: 201,
            data: {
                token,
                user: {
                    id: user.id,
                    email: user.email,
                    phone: user.phone,
                    role: user.role,
                },
            },
            timestamp: new Date().toISOString(),
        };
        res.status(201).json(response);
    }
    catch (error) {
        res.status(error.statusCode || 500).json({
            success: false,
            statusCode: error.statusCode || 500,
            error: error.message || "Signup failed",
            timestamp: new Date().toISOString(),
        });
    }
});
// Get current user endpoint
router.get("/me", auth_1.authMiddleware, (req, res) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({
                success: false,
                statusCode: 401,
                error: "Unauthorized",
                timestamp: new Date().toISOString(),
            });
        }
        const user = mockUsers.get(userId);
        if (!user) {
            return res.status(404).json({
                success: false,
                statusCode: 404,
                error: "User not found",
                timestamp: new Date().toISOString(),
            });
        }
        const response = {
            success: true,
            statusCode: 200,
            data: {
                id: user.id,
                email: user.email,
                phone: user.phone,
                role: user.role,
            },
            timestamp: new Date().toISOString(),
        };
        res.status(200).json(response);
    }
    catch (error) {
        res.status(error.statusCode || 500).json({
            success: false,
            statusCode: error.statusCode || 500,
            error: error.message || "Failed to get user",
            timestamp: new Date().toISOString(),
        });
    }
});
exports.default = router;
//# sourceMappingURL=auth.js.map