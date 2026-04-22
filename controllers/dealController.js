const Deal = require('../models/Deal');

exports.addDeal = async (req, res) => {
  try {
    console.log("Ayi hui Deal ka data:", req.body); // Terminal mein check karne ke liye
    const newDeal = new Deal(req.body);
    await newDeal.save();
    res.status(201).json(newDeal);
  } catch (err) { 
    console.error("Deal Save Error:", err.message);
    res.status(500).json({ error: err.message }); 
  }
};

exports.getDeals = async (req, res) => {
  try {
    const deals = await Deal.find().sort({ createdAt: -1 });
    res.json(deals);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.updateStage = async (req, res) => {
  try {
    const { id } = req.params;
    const { stage } = req.body;
    const updatedDeal = await Deal.findByIdAndUpdate(id, { stage }, { new: true });
    res.json(updatedDeal);
  } catch (err) { res.status(500).json({ error: err.message }); }
};