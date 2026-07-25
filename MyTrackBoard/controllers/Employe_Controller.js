const Employe_Model = require("../models/Employe_Model");

const bcrypt = require("bcryptjs")



module.exports = {
  register: async function (req, res) {
    try {
      req.body["file"] = req.file.filename
      const employe = new Employe_Model(req.body);
      //save can be create
      const items = await employe.save();
      res
        .status(201)
        .json({ success: true, message: "List of employees", data: items });
    } catch (err) {
      res.status(404).json({
        success: false,
        message: "created employe failed",
        data: null,
      });
    }
  },
  getAllemployees: async function (req, res) {
    try {
      const items = await Employe_Model.find();
      res
        .status(201)
        .json({ success: true, message: "List of employees", data: items });
    } catch (err) {
      res.status(406).json({
        success: false,
        message: "cannot get all employees",
        data: null,
      });
    }
  },
  getbyId: async function (req, res) {
    try {
      const items = await Employe_Model.findById(req.params.id);
      res
        .status(201)
        .json({ success: true, message: "employe found", data: items });
    } catch (err) {
      res
        .status(406)
        .json({ success: false, message: "failed to get employee", data: null });
    }
  },
  getbyName: async function (req, res) {
    try {
      const items = await Employe_Model.find({ nom: req.query.nom });
      res
        .status(201)
        .json({ success: true, message: "employe found", data: items });
    } catch (err) {
      res.status(406).json({
        success: false,
        message: "cannot get employees by listening",
        data: null,
      });
    }
  },
  updateemploye: async function (req, res) {
    try {
      req.body["file"] = req.file.filename
      if (req.body.password) {
        req.body.password = bcrypt.hashSync(
          req.body.password, 10
        ).toString();
      }
      const items = await Employe_Model.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );
      res.status(201).json({
        success: true,
        message: "employe updated successfully",
        data: items,
      });
    } catch (err) {
      res.status(406).json({
        success: false,
        message: "Failed to update employe",
        data: null,
      });
    }
  },
  deleteclient: async function (req, res) {
    try {
      const items = await Employe_Model.findByIdAndDelete(req.params.id);
      res.status(201).json({
        success: true,
        message: "employe deleted successfully",
        data: items,
      });
    } catch (err) {
      res.status(406).json({
        success: false,
        message: "Failed to delete employe",
        data: null,
      });
    }
  },
};
