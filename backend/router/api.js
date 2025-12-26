   const apiRoutes = require ("express").Router() // roter nikal rahe h
 const userController =   require("../controller/user")
  const adminController =   require("../controller/admin")     //  then import admin   
  const uploads =require("../middleware/multer")
const auth = require("../middleware/auth")
 // const productCollection =   require("../models/product")
 



    apiRoutes.get("/",(req ,res)=>{ //api create
        res.send("hellow backend...")

    })

    // apiRoutes.post("/data",(req,res)=>{     
    //     console.log(req.body)
    //     res.send("get data ")
        

    // })

    apiRoutes.post("/regdata",userController.regDataController ) //import
   apiRoutes.post("/loginuser",userController.loginDataController)  //go file controller
apiRoutes.post("/addadminproducts", uploads.single("image"),adminController.addadminProductController)
apiRoutes.get("/getproduct",adminController.getAllProductController)  
apiRoutes.delete("/productdelete/:abc",adminController.deleteProductController)   
apiRoutes.get("/editValuedata/:abc",adminController.editValueDataController)  
apiRoutes.post("/productupdate/:abc",adminController.productUpdateController) 
apiRoutes.get("/userproducts",userController.userProductController) 
apiRoutes.get("/userallquery",adminController.userAllQueryController)  
apiRoutes.post("/userquery",userController.userQueryController)  
apiRoutes.delete("/querydelete/:abc",adminController.queryDeleteController)    
apiRoutes.get("/querysingledata/:abc",adminController.querySingleDataController)   
apiRoutes.post("/mailreply/:abc",adminController.mailReplyController)
apiRoutes.post("/cart/save",auth, userController.saveCartDataController)  // auth middleware
apiRoutes.get("/search",userController.searchController)  
apiRoutes.get("/cart/:id",auth,userController.getCartController)  //then file go admin
apiRoutes.post("/create-order",userController.OrderController)
apiRoutes.post("/verify",auth,userController.verifyController)            
// apiRoutes.post("/loginuser", (req, res) => {
//   console.log("Request body:", req.body);
//   res.status(200).json({ message: "Backend working fine ✅" });
// });





    module.exports = apiRoutes
