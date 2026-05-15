
const UsersModel =require("../models/UsersModel");
const jwt=require('jsonwebtoken');
//import UserModel from "../models/UsersModel";
// Registration
exports.registration=(req,res)=>{
let reqBody=req.body
UsersModel.create(reqBody,(err,data)=>{
    if(err){
        res.status(400).json({status:"fail",data:err})
    }
    else{
        res.status(200).json({status:"success",data:data})
    }
})
}

// // uer er profile update
// exports.profileUpdate=(req,res)=>{

// }



exports.login=(req,res)=>{
    let reqBody=req.body
    UsersModel.aggregate([
        {$match:reqBody},
        {$project:{_id:0,email:1,firstName:1,lastName:1,mobile:1,password:1,photo:1}}
    
    ],(err,data)=>{
        if(err){
            res.status(400).json({status:"fail",data:err})
        }
        else{
            if(data.length>0){
                let Payload={exp:Math.floor(Date.now()/1000)+(24*60*60),data:data[0]['email']}
                let token=jwt.sign(Payload,"SecretKey123456789");
                res.status(200).json({status:"success",token:token,data:data[0]})
            }
            else{
                res.status(401).json({status:"unauthorized"})
            }
        }
    })
}



exports.profileUpdate=(req,res)=>{
   let email= req.headers['email']
   let reqBody=req.body;
   UsersModel.updateOne({email:email},reqBody,(err,data)=>{
    if(err){
        res.status(400).json({status:"fail",data:err})
    }
    else{
        res.status(200).json({status:"success",data:data})
    }
   })
}



// exports.profileUpdate = async (req, res) => {

//     try {

//         let email = req.headers['email'];
//         let reqBody = req.body;

//         let data = await UsersModel.updateOne(
//             { email: email },
//             reqBody
//         );

//         res.status(200).json({
//             status: "success",
//             data: data
//         });

//     } catch (err) {

//         res.status(400).json({
//             status: "fail",
//             data: err
//         });

//     }

// }



// const jwt = require("jsonwebtoken");
// const bcrypt = require("bcrypt");
// const UserModel = require("../models/UserModel");

// exports.login = async (req, res) => {
//   try {

//     const user = await UserModel.findOne({ email: req.body.email });

//     if (!user) {
//       return res.status(401).json({ status: "unauthorized" });
//     }

//     const isMatch = await bcrypt.compare(req.body.password, user.password);

//     if (!isMatch) {
//       return res.status(401).json({ status: "unauthorized" });
//     }

//     const token = jwt.sign(
//       {
//         id: user._id,
//         email: user.email
//       },
//       "SecretKey123",
//       { expiresIn: "1d" }
//     );

//     res.json({
//       status: "success",
//       token,
//       data: {
//         email: user.email,
//         firstName: user.firstName,
//         lastName: user.lastName,
//         mobile: user.mobile,
//         photo: user.photo,
//         nickName: user.nickName
//       }
//     });

//   } catch (err) {
//     res.status(500).json({ status: "error", error: err.message });
//   }
// };






// exports.login = (req, res) => {

//     UsersModel.aggregate([
//         {
//             $match: {
//                 email: req.body.email,
//                 password: req.body.password
//             }
//         },
//         {
//             $project: {
//                 _id: 0,
//                 email: 1,
//                 firstName: 1,
//                 lastName: 1,
//                 mobile: 1,
//                 photo: 1
//             }
//         }
//     ], (err, data) => {

//         if (err) {
//             return res.status(400).json({ status: "fail", data: err });
//         }

//         if (data.length > 0) {

//             let payload = {
//                 exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60),
//                 data: data[0].email
//             };

//             let token = jwt.sign(payload, "SecretKey123456789");

//             return res.status(200).json({
//                 status: "success",
//                 token,
//                 data: data[0]
//             });

//         } else {
//             return res.status(401).json({ status: "unauthorized" });
//         }
//     });
// }







// exports.login = async (req, res) => {

//     try {

//         let email = req.body.email;
//         let password = req.body.password;

//         let data = await UsersModel.findOne({
//             email: email,
//             password: password
//         }).select("-_id email firstName mobile");

//         if (!data) {
//             return res.status(401).json({ status: "unauthorized" });
//         }

//         let payload = {
//             exp: Math.floor(Date.now() / 1000) + (24 * 60 * 60),
//             data: data
//         };

//         let token = jwt.sign(payload, "SecretKey123456789");

//         return res.status(200).json({
//             status: "success",
//             token: token,
//             data: data
//         });

//     } catch (error) {
//         return res.status(400).json({
//             status: "fail",
//             error: error.message
//         });
//     }
// }