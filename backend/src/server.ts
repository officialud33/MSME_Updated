import Koa from "koa";
import Router from "koa-router";
import logger = require("koa-logger");
import bodyparser = require("koa-bodyparser");
import { authenticate, requireAdmin } from "./middlewares/middleware";
import { login, signup } from "./controller/auth-controller";
import cors = require("@koa/cors");
import {
  registerUser,
  re_registerUser,
  cancelRegistration,
  forgotRegistration,
  updateCertificate,
  printCertificate,
  udyogCertificate,
  getApplicants,
} from "./controller/applicant-controller";
import { createBlog, deleteBlog, getBlogs, updateBlog } from "./controller/blog-controller";
const port = process.env.PORT || 8080;

const app = new Koa();
const router = new Router();
app.use(logger());
app.use(bodyparser());
app.use(cors());

router.get("/", async (ctx) => {
  ctx.body = "Welcome to Koa";
});

router.post("/signup", signup);
router.post("/login", login);

// Admin Routes
// Blog Routes (Protected with admin access)
router.post("/blogs", authenticate, requireAdmin, createBlog);
router.get("/getBlogs", getBlogs); // Public access
router.put("/blogs/:blogId", authenticate, requireAdmin, updateBlog);
router.delete("/blogs/:blogId", authenticate, requireAdmin, deleteBlog);

// Form APIs
// RegistrationForm - Public access
router.post("/registerUser", registerUser);

// ReRegistrationForm - Admin access required
router.post("/re_registerUser", re_registerUser);

// CancelRegistrationForm - Admin access required
router.post("/cancelRegistration", cancelRegistration);

// ForgetRegistrationForm - Admin access required
router.post("/forgotRegistration", forgotRegistration);

// UpdateCertificateForm - Admin access required
router.put("/updateCertificate", updateCertificate);

// PrintCertificateForm - Public access (for certificate retrieval)
router.get("/printCertificate", printCertificate);

// UdyogCertificateForm - Public access
router.post("/udyogCertificate", udyogCertificate); 
router.get("/applicants", authenticate, requireAdmin, getApplicants);
// router.put(
//   "/applicants/:applicantId",
//   authenticate,
//   requireAdmin,
//   updateApplicant
// );
// router.delete(
//   "/applicants/:applicantId",
//   authenticate,
//   requireAdmin,
//   deleteApplicant
// );

app.use(router.routes());
app.listen(port);
