const express = require("express"); 
const router = express.Router();

const { 
cartProd,
viewCart,
deleteCart } = require("../controller/cartController");

const { verifyToken,verifyUser } = require("../middleware/authMiddleware");

router.post("/addtocart", verifyToken,verifyUser, cartProd);
router.get("/viewcart", verifyToken,verifyUser, viewCart);
router.delete("/deletecart/:id", verifyToken ,verifyUser, deleteCart);

module.exports = router;
