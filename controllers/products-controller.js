const {products}=require('../data');

const getAll=(req,res)=>{
    res.json(products);
};
const getSpecific=(req,res)=>{
    const{id}=req.params;
    const newProducts=products.filter((product)=>product.id===Number(id));
    if(newProducts.length<1){
       return res.status(404).json({message:'product not found'});
    }
    res.status(200).json(newProducts);
}
const searchProduct=(req,res)=>{
    const{name}=req.query;
    newProducts=products.filter((product)=>product.name===name);
    if(newProducts.length<1){
       return res.status(404).json({message:'product not found'});
    }
    res.status(200).json(newProducts);
}
module.exports={getAll,getSpecific,searchProduct};