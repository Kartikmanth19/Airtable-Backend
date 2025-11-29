const mongoose = require('mongoose');
const ResponseSchema = new mongoose.Schema({
  formId: { type: mongoose.Schema.Types.ObjectId, ref: 'Form', required: true },
  airtableRecordId: { type: String },
  answers: { type: Object, default: {} },
  status: { type: String, enum: ['active','deletedInAirtable'], default: 'active' }
}, { timestamps: true });
module.exports = mongoose.model('Response', ResponseSchema);
