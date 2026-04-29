import express from 'express';
import products from '../Models/product.js'
const router= express.Router();
router.get('/',(req,res)=>{
    res.json(products);
})
export default router;