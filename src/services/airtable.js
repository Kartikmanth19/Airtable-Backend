require("dotenv").config();
const axios = require("axios");
const { saveState } = require("../config/stateStore");

const CLIENT_ID = process.env.AIRTABLE_CLIENT_ID;
const CLIENT_SECRET = process.env.AIRTABLE_CLIENT_SECRET;
const REDIRECT_URI = process.env.AIRTABLE_REDIRECT_URI;

exports.getAuthURL = () => {
  const state = Math.random().toString(36).substring(2, 10);

  saveState(state);

const scope = encodeURIComponent(process.env.AIRTABLE_SCOPES);

  return `https://airtable.com/oauth2/v1/authorize?client_id=${CLIENT_ID}&redirect_uri=${encodeURIComponent(
    REDIRECT_URI
  )}&response_type=code&state=${state}&scope=${scope}`;
};


exports.handleCallback = async (code) => {
  const response = await axios.post(
    "https://airtable.com/oauth2/v1/token",
    {
      grant_type: "authorization_code",
      code,
      client_id: CLIENT_ID,
      client_secret: CLIENT_SECRET,
      redirect_uri: REDIRECT_URI,
    },
    {
      headers: { "Content-Type": "application/json" },
    }
  );

  return response.data;
};
