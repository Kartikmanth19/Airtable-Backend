const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
  airtableUserId: { type: String, required: true, unique: true },
  profile: { type: Object, default: {} },
  accessToken: { type: String, required: true },
  refreshToken: { type: String },
  tokenExpiresAt: { type: Date },
  lastLoginAt: { type: Date, default: Date.now }
}, { timestamps: true });
module.exports = mongoose.model('User', UserSchema);
