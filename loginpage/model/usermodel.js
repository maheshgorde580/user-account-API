let mongoose=require("mongoose")
let usersch=new mongoose.Schema({
    "_id":String,
    "name":String,
    "pwd":String,
    "phno":Number
})

let usermodel=mongoose.model("user",usersch)
module.exports=usermodel