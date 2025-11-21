let express=require("express")
const { reg, login, all, upd } = require("../controller/usercon")
let userrt=new express.Router()

userrt.post("/reg",reg)
userrt.post("/login",login)
userrt.get("/all",all)
userrt.put("/upd",upd)

module.exports=userrt