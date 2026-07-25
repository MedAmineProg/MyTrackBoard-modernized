const Demande_Model = require("../models/Demande_Model");




module.exports = {
  sendform: async function (req, res) {
    try {
      const demande = new Demande_Model(req.body);
      //save can be create
      const items = await demande.save();
      res
        .status(201)
        .json({ success: true, message: "List of Forms", data: items });
    } catch (err) {
      res.status(404).json({
        success: false,
        message: "Sending Form Failed",
        data: null,
      });
    }
  },
  getAllforms: async function (req, res) {
    try {
      const items = await Demande_Model.find();
      res
        .status(201)
        .json({ success: true, message: "List of Forms", data: items });
    } catch (err) {
      res.status(406).json({
        success: false,
        message: "cannot get all forms",
        data: null,
      });
    }
  },
  getbyId: async function (req, res) {
    try {
      const items = await Demande_Model.findById(req.params.id);
      res
        .status(201)
        .json({ success: true, message: "Form found", data: items });
    } catch (err) {
      res
        .status(406)
        .json({ success: false, message: "failed to get Forms", data: null });
    }
  },
  updateform: async function (req, res) {
    try {
      const items = await Demande_Model.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );
      res.status(201).json({
        success: true,
        message: "Form updated successfully",
        data: items,
      });
    } catch (err) {
      res.status(406).json({
        success: false,
        message: "Failed to update Form",
        data: null,
      });
    }
  },
  deleteform: async function (req, res) {
    try {
      const items = await Demande_Model.findByIdAndDelete(req.params.id);
      res.status(201).json({
        success: true,
        message: "Form deleted successfully",
        data: items,
      });
    } catch (err) {
      res.status(406).json({
        success: false,
        message: "Failed to delete form",
        data: null,
      });
    }
  },
};
