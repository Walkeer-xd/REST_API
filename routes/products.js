
const express=require('express');
const router=express.Router();
const{getAll,getSpecific,searchProduct}=require('../controllers/products-controller');

router.get('/',getAll);
router.get('/:id',getSpecific);
router.get('/search',searchProduct);
module.exports=router;
