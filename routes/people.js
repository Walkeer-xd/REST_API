const express=require('express');
const router=express.Router();
const{getAll,postPeople,putPeople,deletePeople}=require('../controllers/people-controller');


router.get('/',getAll);
router.post('/',postPeople);
router.put('/:id',putPeople);
router.delete('/:id',deletePeople);

module.exports=router;