import { Request } from "../models/Request.js";
import { Listing } from "../models/Listing.js";

export const createRequest = async (req, res) => {
  try {
    const { listing_id, requested_quantity, message } = req.body;

    if (!listing_id || !requested_quantity) {
      return res.status(400).json({
        success: false,
        message: "listing_id and requested_quantity are required",
      });
    }

    const listing = await Listing.findById(listing_id);

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: "Listing not found",
      });
    }

    if (requested_quantity > listing.quantity_available) {
      return res.status(400).json({
        success: false,
        message: "Requested quantity exceeds available quantity",
      });
    }

    const request = new Request({
      listing_id,
      buyer_id: req.user.userId,
      supplier_id: listing.supplier_id,
      requested_quantity,
      message: message || null,
    });

    await request.save();

    res.status(201).json({
      success: true,
      message: "Request created successfully",
      request,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


export const getSupplierRequests = async (req, res) => {
  try {
    const requests = await Request.find({
      supplier_id: req.user.userId,
    })
      .populate("listing_id", "name category quantity_available unit")
      .populate("buyer_id", "username company_name email")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      requests,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateRequestStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["pending", "accepted", "rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status",
      });
    }

    const request = await Request.findById(id);

    if (!request) {
      return res.status(404).json({
        success: false,
        message: "Request not found",
      });
    }

    if (request.supplier_id.toString() !== req.user.userId.toString()) {
      return res.status(403).json({
        success: false,
        message: "Only the supplier can update this request",
      });
    }

    request.status = status;
    await request.save();

    res.status(200).json({
      success: true,
      message: `Request ${status} successfully`,
      request,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getBuyerRequests = async (req, res) => {
  try {
    const requests = await Request.find({
      buyer_id: req.user.userId,
    })
      .populate("listing_id", "name category unit quantity_available unit_price")
      .populate("supplier_id", "username company_name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      requests,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};