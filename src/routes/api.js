const express = require('express');
const router=express.Router();
const UsersController=require("../controllers/UsersController")
const TasksController=require("../controllers/TasksController")
const AuthVerifyMiddleware=require("../middleware/AuthVerifyMiddleware")



router.post("/registration",UsersController.registration)
//router.post("/profileUpdate",UsersController.profileUpdate)
router.post("/login",UsersController.login)
router.post("/profileUpdate",AuthVerifyMiddleware,UsersController.profileUpdate)
router.post("/createTask",AuthVerifyMiddleware,TasksController.createTask)
router.get("/updateTaskStatus/:id/:status",AuthVerifyMiddleware,TasksController.updateTaskStatus)
router.get("/listTaskByStatus/:status",AuthVerifyMiddleware,TasksController.listTaskByStatus)
router.get("/taskStatusCount",AuthVerifyMiddleware,TasksController.taskStatusCount)





module.exports=router;





























