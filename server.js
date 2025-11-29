require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const connectMongoose = require('./src/config/mongoose');

const authRoutes = require('./src/routes/auth');
const formsRoutes = require('./src/routes/forms');
const responsesRoutes = require('./src/routes/responses');
const webhooksRoutes = require('./src/routes/webhooks');

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ extended: true }));

connectMongoose();

// IMPORTANT FIX
app.use('/auth/airtable', authRoutes);

app.use('/api/forms', formsRoutes);
app.use('/api/responses', responsesRoutes);
app.use('/webhooks/airtable', webhooksRoutes);

app.get('/', (req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
