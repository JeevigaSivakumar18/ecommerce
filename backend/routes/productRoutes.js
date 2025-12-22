const express = require("express"); 
const router = express.Router();

const { addProd,
    getAllProd,
    Searchprod,
    deleteprod } = require("../controller/productController");

const upload = require("../middleware/upload");
const { verifyToken, verifyAdmin } = require("../middleware/authMiddleware");

router.post("/addproduct",  verifyToken, verifyAdmin,  upload.single("image"),  addProd);
router.get("/getallproducts",verifyToken, getAllProd);
router.get("/getproduct/:id", verifyToken,Searchprod);
router.delete("/deleteproduct/:id",  verifyToken, verifyAdmin, deleteprod);


module.exports = router;
