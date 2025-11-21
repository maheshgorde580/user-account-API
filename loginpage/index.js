let express=require("express")
let mongoose=require("mongoose")
const userrt=require("./routes/userroutes")
mongoose.connect("mongodb://localhost:27017/user").then(()=>{
    console.log("DB connection is okay")
}).catch(()=>{
    console.log("Error in Db connection")
})
let app=express()
app.use(express.json())
app.use("/",userrt)
app.listen(2000)