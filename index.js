 const express = require("express");

// const app = express();

// app.get("/", (req, res) => {
//     res.send("Server Running");
// });

// app.listen(5000, () => {
//     console.log("Server Started");
// });


// const express = require("express");

// const app = express();

// const PORT = 5000;

// app.get("/", (req, res) => {
//     res.send("Server Running");
// });

// app.listen(PORT, () => {
//     console.log(`Server Started On Port ${PORT}`);
// });





// const app=require("./app");
// app.listen(5000,function(){
//     console.log("App run @5000")
// })



const app=require("./app");
// for deploying heroku
const PORT=process.env.PORT || 8080;
app.listen(PORT,function(){
    console.log("App run @5000")
})
