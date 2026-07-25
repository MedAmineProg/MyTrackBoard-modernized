const express = require("express");
const Employe_Controller = require("../controllers/Employe_Controller");
const validate = require("../middlewares/validate");
const { employeRegisterSchema, employeUpdateSchema } = require("../validators/schemas");

const route = express.Router();
const upload = require("../middlewares/uploadFile");

route.post("/register", upload.single("file"), validate(employeRegisterSchema), Employe_Controller.register);
route.get("/getAll", Employe_Controller.getAllemployees);
route.get("/getbyId/:id", Employe_Controller.getbyId);
route.get("/getbyname", Employe_Controller.getbyName);
route.put("/update/:id", upload.single("file"), validate(employeUpdateSchema), Employe_Controller.updateemploye);
route.delete("/delete/:id", Employe_Controller.deleteclient);


module.exports = route;
