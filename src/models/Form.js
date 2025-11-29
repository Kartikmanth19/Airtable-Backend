const mongoose = require('mongoose');
const ConditionSchema = new mongoose.Schema({
  questionKey: String,
  operator: { type: String, enum: ['equals','notEquals','contains'] },
  value: mongoose.Schema.Types.Mixed
}, { _id: false });

const QuestionSchema = new mongoose.Schema({
  questionKey: { type: String, required: true },
  airtableFieldId: { type: String, required: true },
  label: { type: String, required: true },
  type: { type: String, enum: ['short_text','long_text','single_select','multi_select','attachment'], required: true },
  required: { type: Boolean, default: false },
  options: { type: [String], default: [] },
  conditionalRules: {
    logic: { type: String, enum: ['AND','OR'], default: 'AND' },
    conditions: [ConditionSchema]
  }
});

const FormSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String },
  airtableBaseId: { type: String, required: true },
  airtableTableId: { type: String, required: true },
  questions: [QuestionSchema]
}, { timestamps: true });
module.exports = mongoose.model('Form', FormSchema);
