const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  budget: { type: String, required: true },
  status: { type: String, default: 'New' },
  agentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // Kis agent ne lead add ki
}, { timestamps: true });

module.exports = mongoose.model('Lead', leadSchema);