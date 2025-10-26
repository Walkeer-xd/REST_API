const{people}=require('../data');

const getAll=(req,res)=>{
    res.status(200).json(people);
};
const postPeople=(req,res)=>{
    const{name}=req.body;
    if(!name){
        return res.status(400).send("enter valid name")
    }
    newPeople=[...people,name];
    res.json(newPeople);
};

const putPeople=(req,res)=>{
    const {name}=req.body;
    const{id}=req.params;
     if(!name){
        return res.status(400).send("enter valid name")
    }
    let newPeople=people.map((person)=>{
        if(person.id===Number(id)){
            person.name=name;
        }
        return person;
    })
    res.status(200).json(newPeople);
    
}

const deletePeople=(req,res)=>{
    const{id}=req.params;
    let newPeople=people.filter((person)=>person.id!==Number(id));
    res.status(200).json(newPeople);
}

module.exports={getAll,postPeople,putPeople,deletePeople};