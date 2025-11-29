const express = require('express');
const router = express.Router();
const ResponseModel = require('../models/Response');
const { createAirtableRecord } = require('../services/airtable');
const Form = require('../models/Form');

// Submit form: validate & save to Airtable + DB
router.post('/:formId/submit', async (req, res) => {
  try {
    const { formId } = req.params;
    const answers = req.body.answers || {};
    const userAccessToken = req.body.accessToken; // demo only

    const form = await Form.findById(formId);
    if (!form) return res.status(404).send('form not found');

    // validate required and select options
    for (const q of form.questions) {
      const val = answers[q.questionKey];
      if (q.required && (val === undefined || val === null || val === '')) return res.status(400).send({ error: `Missing required: ${q.questionKey}` });
      if (q.type === 'single_select' && val != null && !q.options.includes(val)) return res.status(400).send({ error: `Invalid option for ${q.questionKey}` });
      if (q.type === 'multi_select' && val != null && !Array.isArray(val)) return res.status(400).send({ error: `multi_select must be array: ${q.questionKey}` });
    }

    // Build Airtable fields object: use labels as Airtable field names
    const fieldsObj = {};
    for (const q of form.questions) {
      const val = answers[q.questionKey];
      if (val === undefined) continue;
      if (q.type === 'attachment') {
        // attachments must be array of {url: 'public_url'}
        fieldsObj[q.label] = val;
      } else {
        fieldsObj[q.label] = val;
      }
    }

    const airtRes = await createAirtableRecord(userAccessToken, form.airtableBaseId, form.airtableTableId, fieldsObj);
    const airtId = airtRes?.id || (airtRes?.records && airtRes.records[0]?.id);

    const resp = new ResponseModel({ formId: form._id, airtableRecordId: airtId, answers });
    await resp.save();
    res.json({ saved: true, response: resp });
  } catch (err) { console.error(err.response?.data || err.message); res.status(500).send('error submitting'); }
});

// list responses for form (DB only)
router.get('/:formId', async (req, res) => {
  const list = await ResponseModel.find({ formId: req.params.formId }).sort({ createdAt: -1 }).limit(200);
  res.json(list);
});

module.exports = router;
