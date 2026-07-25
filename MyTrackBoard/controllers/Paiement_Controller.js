const Paiement_Model = require("../models/Paiement_Model");




module.exports = {
  setPaiement: async function (req, res) {
    try {
      const Paiement = new Paiement_Model(req.body);
      //save can be create
      const items = await Paiement.save();
      res
        .status(201)
        .json({ success: true, message: "Liste des Paiements", data: items });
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
      // Admins see every payment request; employees only see their own.
      const scope = req.user_data.isAdmin ? {} : { employe: req.user_data.id };
      const items = await Paiement_Model.find(scope);
      res
        .status(201)
        .json({ success: true, message: "Liste des Paiements", data: items });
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
      const items = await Paiement_Model.findById(req.params.id);
      res
        .status(201)
        .json({ success: true, message: "Paiement found", data: items });
    } catch (err) {
      res
        .status(406)
        .json({ success: false, message: "failed to get Paiement", data: null });
    }
  },
  updatePaiement: async function (req, res) {
    try {
      const items = await Paiement_Model.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );
      res.status(201).json({
        success: true,
        message: "Paiement updated successfully",
        data: items,
      });
    } catch (err) {
      res.status(406).json({
        success: false,
        message: "Failed to update Paiement",
        data: null,
      });
    }
  },
  deletePaiement: async function (req, res) {
    try {
      const items = await Paiement_Model.findByIdAndDelete(req.params.id);
      res.status(201).json({
        success: true,
        message: "Paiement deleted successfully",
        data: items,
      });
    } catch (err) {
      res.status(406).json({
        success: false,
        message: "Failed to delete Paiement",
        data: null,
      });
    }
  },
};
