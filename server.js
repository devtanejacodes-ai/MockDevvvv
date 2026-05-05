let express = require('express')
// let fs = require('fs')
let app = express()

let data=
[
    {"sr_no":"1","name":"carrot", "img":"Images/carrot.jpeg", "price":"Rs.30","description":"An orange carrot"},
    {"sr_no":"1","name":"tomato", "img":"Images/carrot.jpeg", "price":"Rs.20","description":"A red fresh tomato"},
    {"sr_no":"1","name":"Vegetable Basket", "img":"Images/vegetables1.jpeg", "price":"Rs.100","description":"A basket full of fresh vegetables"},
]

let singleData = {"sr_no":"1","name":"carrot","img":"Images/carrot.jpeg", "price":"Rs.30","description":"An orange carrot"};
app.use(express.json())
app.use(express.static("public/"))

app.get("/data",(req , res)=>
{
    
    console.log(singleData);
    console.log("sentttt")
    res.json((singleData));
})

    // console.log(data);

app.listen(3000, ()=>{
    console.log("chal gya server");
})






