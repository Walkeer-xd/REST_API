const { log } = require('console');
const express=require('express');
const{products,people}=require('./data.js')
const morgan=require('morgan');
const peopleRoute=require('./routes/people.js');
const productRoute=require('./routes/products.js')
const app=express();


app.use(express.json());
app.use(express.urlencoded({extended:'false'}));
app.use(morgan('tiny'));
app.use('/api/people',peopleRoute);
app.use('/api/products',productRoute);


app.get('/',(req,res)=>{
    res.json('API is running');
})


app.listen(5000,()=>{
    console.log('Server is listening on port:5000...');
    
});