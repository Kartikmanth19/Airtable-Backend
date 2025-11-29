const express = require('express');
const router = express.Router();
const ResponseModel = require('../models/Response');

router.post('/', async (req, res) => {
  // Expected simplified payload: { type: 'update'|'delete', recordId: 'rec123', fields: {...} }
  const event = req.body;
  try {
    if (event.type === 'update') {
      const rec = await ResponseModel.findOne({ airtableRecordId: event.recordId });
      if (rec) {
        rec.answers = { ...rec.answers, ...event.fields };
        await rec.save();
      }
    } else if (event.type === 'delete') {
      const rec = await ResponseModel.findOne({ airtableRecordId: event.recordId });
      if (rec) {
        rec.status = 'deletedInAirtable';
        await rec.save();
      }
    }
    res.json({ ok: true });
  } catch (err) { console.error(err); res.status(500).send('webhook error'); }
});

module.exports = router;
