import Record from "../models/Record.js";

export const createRecord = async (req, res) => {
  try {
    const { amount, type, category, date, notes } = req.body;

    const record = await Record.create({
      amount,
      type,
      category,
      date,
      notes,
      createdBy: req.user.id
    });

    res.status(201).json({
      message: "Record created",
      record
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const getRecords = async (req, res) => {
  try {
    const { type, category } = req.query;

    let filter = { createdBy: req.user.id };

    if (type) filter.type = type;
    if (category) filter.category = category;

    const records = await Record.find(filter);

    res.status(200).json({
      count: records.length,
      records
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateRecord = async (req, res) => {
  try {
    const record = await Record.findById(req.params.id);

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    const updated = await Record.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const deleteRecord = async (req, res) => {
  try {
    const record = await Record.findById(req.params.id);

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    
    if (record.createdBy.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Not authorized to delete this record"
      });
    }

    await record.deleteOne();

    res.json({ message: "Record deleted" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const getSummary = async (req, res) => {
  try {
    const userId = req.user.id;

    const records = await Record.find({ createdBy: userId });

    let totalIncome = 0;
    let totalExpense = 0;

    records.forEach((r) => {
      if (r.type === "income") totalIncome += r.amount;
      else totalExpense += r.amount;
    });

    const netBalance = totalIncome - totalExpense;

    res.json({
      totalIncome,
      totalExpense,
      netBalance
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};