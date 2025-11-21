const usermodel=require("../model/usermodel")
let express=require("express")
let bcrypt=require("bcrypt")
// let jwt=require("jsonwebtoken")

let reg=async(req,res)=>{
    try{
        let obj=await usermodel.findById(req.body._id)
        if(obj)
        {
            res.json({"msg":"Account existed with this f{obj}"})
        }
        else{
            let hashcode=await bcrypt.hash(req.body.pwd,10)
            let data=new usermodel({...req.body,"pwd":hashcode})
            data.save()
            res.json({"msg":"Account Created successful"})
        }
    }
    catch{
        res.json({"msg":"Error in Registration"})
    }
}

let login=async(req,res)=>{
    try{
        let obj=await usermodel.findById(req.body._id)
        if(obj)
        {
            let f=await bcrypt.compare(req.body.pwd,obj.pwd)
            if(f)
            {
                res.json({"msg":"login successful"})
            }
            else{
                res.json({"msg":"Enter a right password"})
            }
        }
        else{
            res.json({"msg":"Check email"})
        }
    }
    catch{
        res.json({"msg":"Error in login"})
    }
}

let all=async(req,res)=>{
    try{
        let data=await usermodel.find({},{"pwd":0})
        res.json(data)
    }
    catch{
        res.json({"msg":"Error in getting all data"})
    }
}
let upd=async(req,res)=>{
    try{
        await usermodel.findByIdAndUpdate({"_id":req.body._id},req.body)
        res.json({"msg":"Update successful"})
    }
    catch{
        res.json({"msg":"Error in updating"})
    }
}
module.exports={reg,login,all,upd}