const mongoose = require('mongoose');
module.exports = function connectMongoose() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/airtable_form_builder';
  mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error', err));
};
