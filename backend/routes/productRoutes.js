const express = require("express"); 
const router = express.Router();

const { addProd,
    getAllProd,
    Searchprod,
    deleteprod } = require("../controller/productController");

const { verifyToken, verifyAdmin } = require("../middleware/authMiddleware");

router.post("/addproduct",  verifyToken, verifyAdmin, addProd);
router.get("/getallproducts",verifyToken, getAllProd);
router.get("/getproduct/:id", verifyToken,Searchprod);
router.delete("/deleteproduct/:id",  verifyToken, verifyAdmin, deleteprod);

module.exports = router;
