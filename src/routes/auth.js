const express = require("express");
const router = express.Router();
const { getAuthURL, handleCallback } = require("../services/airtable");
const { getState } = require("../config/stateStore");

// Step 1 – redirect user to Airtable OAuth
router.get("/", (req, res) => {
  const url = getAuthURL();
  res.redirect(url);
});

// Step 2 – Airtable redirects back here
router.get("/callback", async (req, res) => {
  console.log("✨ CALLBACK HIT!");
  console.log("Query Params:", req.query);

  const { code, state } = req.query;

  if (!code) return res.status(400).send("Missing code");

  // Validate state
  const expected = getState();
  if (state !== expected) {
    console.log("❌ Invalid state:", state, "expected:", expected);
    return res.status(400).send("Invalid state");
  }

  try {
    const token = await handleCallback(code);
    console.log("✔ Token received:", token);
    res.json({ success: true, token });
  } catch (err) {
    console.error("OAuth error:", err.response?.data || err);
    res.status(500).send(err.response?.data || err.message);
  }
});

module.exports = router;
