const Message_Model = require("../models/Message_Model");




module.exports = {
  sendMessage: async function (req, res) {
    try {
      const Message = new Message_Model(req.body);
      //save can be create
      const items = await Message.save();
      res
        .status(201)
        .json({ success: true, message: "Liste des Messages", data: items });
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
      // Admins see every message; employees only see their own.
      const scope = req.user_data.isAdmin ? {} : { employe: req.user_data.id };
      const items = await Message_Model.find(scope);
      res
        .status(201)
        .json({ success: true, message: "Liste des Messages", data: items });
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
      const items = await Message_Model.findById(req.params.id);
      res
        .status(201)
        .json({ success: true, message: "Message found", data: items });
    } catch (err) {
      res
        .status(406)
        .json({ success: false, message: "failed to get Message", data: null });
    }
  },
  updateMessage: async function (req, res) {
    try {
      const items = await Message_Model.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );
      res.status(201).json({
        success: true,
        message: "Message updated successfully",
        data: items,
      });
    } catch (err) {
      res.status(406).json({
        success: false,
        message: "Failed to update Message",
        data: null,
      });
    }
  },
  deleteMessage: async function (req, res) {
    try {
      const items = await Message_Model.findByIdAndDelete(req.params.id);
      res.status(201).json({
        success: true,
        message: "Message deleted successfully",
        data: items,
      });
    } catch (err) {
      res.status(406).json({
        success: false,
        message: "Failed to delete Message",
        data: null,
      });
    }
  },
};
