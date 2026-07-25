const mongoose = require("mongoose")
const validator = require("validator")
const bcrypt = require("bcryptjs")

//nfar9ou bin children w parents
const baseOptions = {
    discriminatorKey: 'itemtype',
    collection: 'users'
}


const userSchema = mongoose.Schema({
nom:{
    type:String,
    required:true,
    trim:true
},
prenom:{
    type:String,
    required:true,
    trim:true
},
email:{
    type:String,
    required:true,
    trim:true,
    lowercase:true,
    //pour valider email (Mongoose uses `validate`, not `validator`)
    validate:[validator.isEmail,"please enter a valid email"]
},
password:{
    type:String,
    required:true,
    trim:true,
    minlength:[8,"password should be at least 8 characters"]
},

loginStatus:{
    type:String,
    default:"active",
    trim:true
},
// Admins (HR/dashboard users) see every record; regular employees only
// see their own. Set via the createAdmin seed script, never over HTTP.
isAdmin:{
    type:Boolean,
    default:false
},
adresse:{
    type:String,
    required:true,
    trim:true
},
}, baseOptions,{timestamps:true})
userSchema.pre("save",function(next){
    this.password = bcrypt.hashSync(this.password,10)
    this.loginStatus= this.loginStatus.charAt(0).toUpperCase()+this.loginStatus.slice(1);
    next()
})

module.exports = mongoose.model("Users",userSchema)