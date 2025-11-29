const express = require('express');
const router = express.Router();
const Form = require('../models/Form');

// Create form
router.post('/', async (req, res) => {
  try {
    const { ownerId, title, airtableBaseId, airtableTableId, questions } = req.body;
    const allowed = ['short_text','long_text','single_select','multi_select','attachment'];
    for (const q of questions) if (!allowed.includes(q.type)) return res.status(400).send({ error: 'Unsupported field type: ' + q.type });
    const form = new Form({ owner: ownerId, title, airtableBaseId, airtableTableId, questions });
    await form.save();
    res.json(form);
  } catch (err) { console.error(err); res.status(500).send('err'); }
});

// Get form by id
router.get('/:formId', async (req, res) => {
  const form = await Form.findById(req.params.formId);
  if (!form) return res.status(404).send('Not found');
  res.json(form);
});

// list forms (optionally by owner)
router.get('/', async (req, res) => {
  const ownerId = req.query.ownerId;
  const forms = await Form.find(ownerId ? { owner: ownerId } : {}).limit(50);
  res.json(forms);
});

module.exports = router;
