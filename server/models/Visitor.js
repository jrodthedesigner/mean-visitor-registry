const mongoose = require('mongoose');

const visitorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  feedback: String
});

module.exports = mongoose.model('Visitor', visitorSchema);
