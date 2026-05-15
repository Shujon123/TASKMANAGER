// // basic lib import
// const express = require("express");
// const router = require("./src/routes/api");
// const app = new express();
// const bodyParser=require('body-parser')



// app.use("/api/v1", router);






// // security middleware import
// // security er jonno ei ei middleware gulo niye nilam
//    const rateLimit= require('express-rate-limit')
//     const helmet=require('helmet')
//    const mongoSanitze= require('express-mongo-sanitize')
//    const xssClean= require('xss-clean')
//   const hpp=  require('hpp')
//   const cors=  require('cors')


// //   database lib import
//   const mongoose=require('mongoose');
// // now eguloke we routing er agei use korbo

// // security middleware implement
// app.use(cors());
// app.use(helmet());
// app.use(mongoSanitze())
// // xss er instance create kore nilam
// app.use(xssClean())
// app.use(hpp())
// app.use(bodyParser.json())

// // request rate limiting
// // search express rate limit documentation
// // jokhon kono http req ke limit korte chawa hobe kono akta specific ip er jonno tokhon kichu property diye sei limit ta make kore nite hobe,
// const limiter=rateLimit({
//     windowMs: 15 * 60 * 1000, // 15 minutes
//     // 2nd property holo max
//     max:100, //limit each ip to 100 requests per windowMs
// })
// // now app ei limiter ke use korbe
// app.use(limiter)
// // mongodb database connection

// // let URI=" mongodb://127.0.0.1:27017/todo";
// // let OPTION={user:'',pass:''}
// // mongoose.connect(URI, OPTION,(error)=>{
// //     // callback funciton ei arrow function tiy holo callback function
// //     console.log("connection success")
// //     console.log(error)

// // }
// // )


// const mongoose = require("mongoose");

// // let URI = "mongodb+srv://shujon1234:<shujon1234>@cluster0.6iwhewc.mongodb.net/?todo=Cluster0";

// // mongoose.connect(URI)
// // .then(() => {
// //     console.log("Connection Success");
// // })
// // .catch((error) => {
// //     console.log(error);
// // });
// // // eti holo mongodb er defaul port

// const mongoose = require("mongoose");

// let URI = "mongodb+srv://shujon1234:shujon1234@cluster0.6iwhewc.mongodb.net/todo";

// mongoose.connect(URI)
// .then(() => {
//     console.log("Connection Success");
// })
// .catch((error) => {
//     console.log(error);
// });

// app.use("api/v1",router)

// // and maximum limi jokhon par hoye jabe jokhon user ke block kora hobe tokhon ki message deya hobe setir documentation o okhane pawa jabe

// // now ei rateLimite theke akta limiter make kore nibo, and er vitor 1st e akta json object jabe and ei json object er vitore our 1st property holko window ms



// //module.exports=router;

// module.exports = app;


const express = require("express");
const router = require("./src/routes/api");

const rateLimit = require("express-rate-limit");
const helmet = require("helmet");
//const mongoSanitize = require("express-mongo-sanitize");
//const xssClean = require("xss-clean");
const hpp = require("hpp");
const cors = require("cors");

const mongoose = require("mongoose");

const app = express();


// Security Middleware
app.use(cors());
app.use(helmet());
//app.use(mongoSanitize());
//app.use(xssClean());
app.use(hpp());


// Body Parser
app.use(express.json());


// Rate Limiter
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
});

app.use(limiter);


// Database Connection
// let URI = "mongodb://shujon1234:shujon1234@cluster0.6iwhewc.mongodb.net/todo";



// let URI = "mongodb://shujon1234:<shujon1234>@ac-ikwhmik-shard-00-00.6iwhewc.mongodb.net:27017,ac-ikwhmik-shard-00-01.6iwhewc.mongodb.net:27017,ac-ikwhmik-shard-00-02.6iwhewc.mongodb.net:27017/?ssl=true&replicaSet=atlas-9arsxt-shard-0&authSource=admin&todo=Cluster0";
// mongoose.connect(URI)
// .then(() => {
//     console.log("Connection Success");
// })
// .catch((error) => {
//     console.log(error);
// });
// const mongoose = require("mongoose");

let URI = "mongodb://shujon1234:shujon1234@ac-ikwhmik-shard-00-00.6iwhewc.mongodb.net:27017,ac-ikwhmik-shard-00-01.6iwhewc.mongodb.net:27017,ac-ikwhmik-shard-00-02.6iwhewc.mongodb.net:27017/todo?ssl=true&replicaSet=atlas-9arsxt-shard-0&authSource=admin&appName=Cluster0";

mongoose.connect(URI)
.then(() => {
    console.log("Connection Success");
})
.catch((error) => {
    console.log("Connection Failed");
    console.log(error);
});

// let URI = "mongodb+srv://shujon1234:shujon1234@cluster0.6iwhewc.mongodb.net/todo?retryWrites=true&w=majority";

// mongoose.connect(URI)
// .then(() => {
//     console.log("Connection Success");
// })
// .catch((error) => {
//     console.log("Connection Failed");
//     console.log(error);
// });




// let URI="mongodb://shujon1234:shujon1234@ac-ikwhmik-shard-00-00.6iwhewc.mongodb.net:27017,ac-ikwhmik-shard-00-01.6iwhewc.mongodb.net:27017,ac-ikwhmik-shard-00-02.6iwhewc.mongodb.net:27017/todo?ssl=true&replicaSet=atlas-9arsxt-shard-0&authSource=admin&appName=Cluster0";
// let OPTION={user:'',pass:''}
// mongoose.connect(URI, OPTION,(error)=>{
//     // callback funciton ei arrow function tiy holo callback function
//     console.log("connection success")
//     console.log(error)

// }
// )
app.get("/",(req,res)=>{
    res.send("Server Running")
})



// Routing
app.use("/api/v1", router);


module.exports = app;