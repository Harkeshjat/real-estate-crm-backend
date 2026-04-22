const mongoose = require('mongoose');

const dealSchema = new mongoose.Schema({
  title: { type: String, required: true },
  client: { type: String, required: true },
  value: { type: Number, required: true },
  stage: { type: String, enum: ['Inquiry', 'Negotiation', 'Agreement', 'Closed'], default: 'Inquiry' },
  commission: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Deal', dealSchema);