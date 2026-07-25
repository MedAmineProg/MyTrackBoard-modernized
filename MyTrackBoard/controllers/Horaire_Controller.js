const Horaire_Model = require("../models/Horaire_Model");




module.exports = {
  setstarttime: async function (req, res) {
    try {
      const horaire = new Horaire_Model(req.body);
      //save can be create
      const items = await horaire.save();
      res
        .status(201)
        .json({ success: true, message: "List of Time", data: items });
    } catch (err) {
      res.status(404).json({
        success: false,
        message: "Time Setting Failed",
        data: null,
      });
    }
  },
  getAlltimes: async function (req, res) {
    try {
      const items = await Horaire_Model.find();
      res
        .status(201)
        .json({ success: true, message: "List of times", data: items });
    } catch (err) {
      res.status(406).json({
        success: false,
        message: "cannot get all times",
        data: null,
      });
    }
  },
  getbyId: async function (req, res) {
    try {
      const items = await Horaire_Model.findById(req.params.id);
      res
        .status(201)
        .json({ success: true, message: "employe found", data: items });
    } catch (err) {
      res
        .status(406)
        .json({ success: false, message: "failed to get employee", data: null });
    }
  },
  updatetime: async function (req, res) {
    try {
      const items = await Horaire_Model.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );
      res.status(201).json({
        success: true,
        message: "Time updated successfully",
        data: items,
      });
    } catch (err) {
      res.status(406).json({
        success: false,
        message: "Failed to update Time",
        data: null,
      });
    }
  },
  deletetime: async function (req, res) {
    try {
      const items = await Horaire_Model.findByIdAndDelete(req.params.id);
      res.status(201).json({
        success: true,
        message: "Time deleted successfully",
        data: items,
      });
    } catch (err) {
      res.status(406).json({
        success: false,
        message: "Failed to delete Time",
        data: null,
      });
    }
  },
};
