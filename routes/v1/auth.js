import express from "express";
import { SignUp, SignIn, VerifyEmail, ResendVerificationToken, AdminSignIn, AddAdmin, DeleteAdmin, GetAllAdmins, AdminPasswordResetSend, AdminPasswordResetVerify, studentPasswordResetSend, studentPasswordResetVerify } from "../../controllers/auth/index.js";
import verifyTken from "../../verifyToken.js";
import { sendBroadcast, getBroadcastHistory } from "../../controllers/broadcasts/index.js";
import { parseBroadcastForm } from "../../utils/broadcastImageUpload.js";

const router = express.Router();
const requireAdmin = (req, res, next) => {
    if (!req.user || !["admin", "super-admin"].includes(req.user.role)) {
        return res.status(403).json({ message: "Only admin and super-admin can perform this action" });
    }
    next();
};

/**
 * @swagger
 * /auth/signup:
 *   post:
 *     summary: Register a student account
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password, studentType]
 *             properties:
 *               email: { type: string, format: email }
 *               password: { type: string }
 *               studentType:
 *                 type: string
 *                 enum: [undergraduate, MSC, PGD, PHD, MBA, M.ENG, M.PHIL]
 *     responses:
 *       200: { description: Student created successfully }
 *       400: { description: Missing/invalid student type or no qualifying payment }
 */
/**
 * @swagger
 * /auth/admin/broadcasts:
 *   post:
 *     summary: Send a designed email to all students or one student type
 *     tags: [Admin broadcasts]
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [subject, title, body]
 *             properties:
 *               subject: { type: string, maxLength: 200 }
 *               title: { type: string, maxLength: 200 }
 *               body: { type: string, maxLength: 20000 }
 *               studentType:
 *                 type: string
 *                 description: Omit or use all to include everyone
 *                 enum: [all, undergraduate, MSC, PGD, PHD, MBA, M.ENG, M.PHIL]
 *               image:
 *                 type: string
 *                 format: binary
 *                 description: Optional JPEG, PNG, WebP, or GIF image, maximum 5 MB
 *     responses:
 *       200: { description: Broadcast sent to all selected recipients }
 *       207: { description: Broadcast partially sent; per-recipient outcomes are saved }
 *       400: { description: Invalid request }
 *       403: { description: Admin role required }
 *   get:
 *     summary: List broadcast history
 *     tags: [Admin broadcasts]
 *     security: [{ bearerAuth: [] }]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, minimum: 1, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, minimum: 1, maximum: 100, default: 20 }
 *     responses:
 *       200: { description: Paginated broadcast records and delivery counts }
 *       403: { description: Admin role required }
 */

router.post('/signup', SignUp);
router.post('/login', SignIn);
router.post('/verify-email', VerifyEmail);
router.post('/resend-token', ResendVerificationToken);
router.post('/password-reset/send', studentPasswordResetSend);
router.post('/password-reset/verify', studentPasswordResetVerify);
router.post('/admin/login', AdminSignIn);
router.post('/admin/signup', verifyTken, AddAdmin);
router.post('/admin/broadcasts', verifyTken, requireAdmin, parseBroadcastForm, sendBroadcast);
router.get('/admin/broadcasts', verifyTken, requireAdmin, getBroadcastHistory);
router.delete('/admin/:adminId', verifyTken, DeleteAdmin);
router.get('/admin/list', verifyTken, GetAllAdmins);
router.post('/admin/password-reset/send', AdminPasswordResetSend);
router.post('/admin/password-reset/verify', AdminPasswordResetVerify);




export default router;
