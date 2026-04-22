const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  title: { type: String, required: true },
  location: { type: String, required: true },
  price: { type: Number, required: true },
  type: { type: String, default: 'Residential' },
  beds: { type: Number, required: true },
  baths: { type: Number, required: true },
  size: { type: String, required: true },
  status: { type: String, default: 'Available' },
  image: { type: String, default: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80' }
}, { timestamps: true });

module.exports = mongoose.model('Property', propertySchema);