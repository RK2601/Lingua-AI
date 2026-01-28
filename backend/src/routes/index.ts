import { Router } from "express";
import authRoutes from "./auth";
import userRoutes from "./users";
import aiRoutes from "./ai";
import paymentRoutes from "./payments";
import fileRoutes from "./files";
import testRoutes from "./tests";
import practiceRoutes from "./practice";
import publicRoutes from "./public";
import mockExamRoutes from "./mockExams";
import communityRoutes from "./community";
import adminRoutes from "./admin";
import courseRoutes from "./courses";

const router = Router();

router.get("/", (_req, res) => {
  res.json({ ok: true });
});

router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/ai", aiRoutes);
router.use("/", publicRoutes);
router.use("/", paymentRoutes);
router.use("/", fileRoutes);
router.use("/", testRoutes);
router.use("/", practiceRoutes);
router.use("/", mockExamRoutes);
router.use("/", communityRoutes);
router.use("/", adminRoutes);
router.use("/", courseRoutes);

export default router;
