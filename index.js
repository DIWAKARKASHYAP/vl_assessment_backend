import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./db.js";
import { verifyToken, verifyRole } from "./middleware/auth.js";
import { signup, login } from "./controllers/userController.js";
import {
  createListing,
  getSupplierListings,
  updateListing,
  getAllActiveListings,
} from "./controllers/listingController.js";
import {
  createRequest,
  getSupplierRequests,
  updateRequestStatus,
  getBuyerRequests,
} from "./controllers/requestController.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

/* ===========================
        AUTH ROUTES
=========================== */
app.post("/api/auth/signup", signup);
app.post("/api/auth/login", login);

/* ===========================
        LISTING ROUTES (SUPPLIER)
=========================== */
app.post(
  "/api/create_listings",
  verifyToken,
  verifyRole(["supplier"]),
  createListing
);
app.get(
  "/api/listings/my-listings",
  verifyToken,
  verifyRole(["supplier"]),
  getSupplierListings
);
app.put(
  "/api/listings/:id",
  verifyToken,
  verifyRole(["supplier"]),
  updateListing
);

/* ===========================
        LISTING ROUTES (BUYER)
=========================== */
app.get("/api/listings", verifyToken, getAllActiveListings);

/* ===========================
        REQUEST ROUTES
=========================== */
app.post(
  "/api/requests",
  verifyToken,
  verifyRole(["buyer"]),
  createRequest
);
app.get(
  "/api/requests/incoming",
  verifyToken,
  verifyRole(["supplier"]),
  getSupplierRequests
);
app.get(
  "/api/requests/my-requests",
  verifyToken,
  verifyRole(["buyer"]),
  getBuyerRequests
);
app.put(
  "/api/requests/:id/status",
  verifyToken,
  verifyRole(["supplier"]),
  updateRequestStatus
);

/* ===========================
        HEALTH CHECK
=========================== */
app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "Server is running" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
