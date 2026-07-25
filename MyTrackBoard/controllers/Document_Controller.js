const Document_Model = require("../models/Document_Model");




module.exports = {
  sendDocument: async function (req, res) {
    try {
      req.body["file"] = req.file.filename
      const document = new Document_Model(req.body);
      const item = await document.save();
      res.status(201).json({
        success: true,
        message: "document created successfully",
        data: item,
      });
    } catch (err) {
      res.status(404).json({
        success: false,
        message: "created document failed",
        data: null,
      });
    }
  },
  getAllDocuments: async function (req, res) {
    try {
      // Admins see every document; employees only see their own.
      const scope = req.user_data.isAdmin ? {} : { employe: req.user_data.id };
      const items = await Document_Model.find(scope);
      res
        .status(201)
        .json({ success: true, message: "List of Documents", data: items });
    } catch (err) {
      res.status(406).json({
        success: false,
        message: "cannot get all Documents",
        data: null,
      });
    }
  },
  getbyId: async function (req, res) {
    try {
      const items = await Document_Model.findById(req.params.id);
      res
        .status(201)
        .json({ success: true, message: "Document found", data: items });
    } catch (err) {
      res
        .status(406)
        .json({ success: false, message: "failed to get Documents", data: null });
    }
  },
  updateDocument: async function (req, res) {
    try {
      const items = await Document_Model.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );
      res.status(201).json({
        success: true,
        message: "Document updated successfully",
        data: items,
      });
    } catch (err) {
      res.status(406).json({
        success: false,
        message: "Failed to update Document",
        data: null,
      });
    }
  },
  deleteDocument: async function (req, res) {
    try {
      const items = await Document_Model.findByIdAndDelete(req.params.id);
      res.status(201).json({
        success: true,
        message: "Document deleted successfully",
        data: items,
      });
    } catch (err) {
      res.status(406).json({
        success: false,
        message: "Failed to delete Document",
        data: null,
      });
    }
  },
};
