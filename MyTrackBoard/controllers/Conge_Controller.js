const Conge_Model = require("../models/Conge_Model");




module.exports = {
  setconge: async function (req, res) {
    try {
      const conge = new Conge_Model(req.body);
      //save can be create
      const items = await conge.save();
      res
        .status(201)
        .json({ success: true, message: "Liste des conges", data: items });
    } catch (err) {
      res.status(404).json({
        success: false,
        message: "Echec",
        data: null,
      });
    }
  },
  getAll: async function (req, res) {
    try {
      // Admins see every leave request; employees only see their own.
      const scope = req.user_data.isAdmin ? {} : { employe: req.user_data.id };
      const items = await Conge_Model.find(scope);
      res
        .status(201)
        .json({ success: true, message: "Liste des conges", data: items });
    } catch (err) {
      res.status(406).json({
        success: false,
        message: "cannot get all",
        data: null,
      });
    }
  },
  getbyId: async function (req, res) {
    try {
      const items = await Conge_Model.findById(req.params.id);
      res
        .status(201)
        .json({ success: true, message: "conge found", data: items });
    } catch (err) {
      res
        .status(406)
        .json({ success: false, message: "failed to get Conge", data: null });
    }
  },
  updateconge: async function (req, res) {
    try {
      const items = await Conge_Model.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );
      res.status(201).json({
        success: true,
        message: "conge updated successfully",
        data: items,
      });
    } catch (err) {
      res.status(406).json({
        success: false,
        message: "Failed to update conge",
        data: null,
      });
    }
  },
  deleteconge: async function (req, res) {
    try {
      const items = await Conge_Model.findByIdAndDelete(req.params.id);
      res.status(201).json({
        success: true,
        message: "Conge deleted successfully",
        data: items,
      });
    } catch (err) {
      res.status(406).json({
        success: false,
        message: "Failed to delete Conge",
        data: null,
      });
    }
  },
};
