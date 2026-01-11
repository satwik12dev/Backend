const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");
const sendEmail = require("../utils/sendEmail");

router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // ✅ Save to DB (MAIN SUCCESS)
    const newContact = new Contact({ name, email, message });
    await newContact.save();

    // ⚠️ Send email (NON-BLOCKING)
    sendEmail({ name, email, message })
      .then(() => {
        console.log("Email sent successfully");
      })
      .catch((err) => {
        console.error("Email error:", err.message);
      });

    // ✅ ALWAYS return success if DB save worked
    return res.status(201).json({
      success: true,
      message: "Message sent successfully",
    });

  } catch (error) {
    console.error("Contact route error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
});

module.exports = router;
