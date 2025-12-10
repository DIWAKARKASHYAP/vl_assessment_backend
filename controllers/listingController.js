import { Listing } from "../models/Listing.js";

export const createListing = async (req, res) => {
  try {
    const { category, name, description, quantity_available, unit, location_country, pricing_mode, unit_price,
    } = req.body;

    if ( !category || !name || !description || !quantity_available || !unit || !location_country || !pricing_mode) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be provided",
      });
    }

    if (pricing_mode === "fixed" && !unit_price) {
      return res.status(400).json({
        success: false,
        message: "unit_price is required for fixed pricing mode",
      });
    }

    const listing = new Listing({
      supplier_id: req.user.userId,
      category,
      name,
      description,
      quantity_available,
      unit,
      location_country,
      pricing_mode,
      ...(pricing_mode === "fixed" && { unit_price }),
    });

    await listing.save();

    res.status(201).json({
      success: true,
      message: "Listing created successfully",
      listing,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getSupplierListings = async (req, res) => {
  try {
    const listings = await Listing.find({
      supplier_id: req.user.userId,
    }).populate("supplier_id", "username company_name");

    res.status(200).json({
      success: true,
      listings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const updateListing = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const listing = await Listing.findById(id);

    if (!listing) {
      return res.status(404).json({
        success: false,
        message: "Listing not found",
      });
    }

    if (listing.supplier_id.toString() !== req.user.userId.toString()) {
      return res.status(403).json({
        success: false,
        message: "You can only edit your own listings",
      });
    }

    Object.assign(listing, updates);
    await listing.save();

    res.status(200).json({
      success: true,
      message: "Listing updated successfully",
      listing,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const getAllActiveListings = async (req, res) => {
  try {
    const { category } = req.query;

    let query = { is_active: true };

    if (category) {
      query.category = category;
    }

    const listings = await Listing.find(query).populate(
      "supplier_id",
      "username company_name"
    );

    res.status(200).json({
      success: true,
      listings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
