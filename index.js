 const express = require('express')
 const NodeCache = require( "node-cache");

 const app = express()
 const myCache = new NodeCache({stdTTL: 10});// for 10 sec
 //---------------------------------------Database
 const products = [
    {id:1, name: "laptop"},
    {id:2, name: "mobile"},

 ]

 //--------------------Api
app.get("/", (req, res) => {
     const cacheData = myCache .get("products")
    
    if (cacheData ) {
        return res.json({source:"cache", data: cacheData})
    }else{
        myCache.set("products", products)
         return res.json({source: "Direct server", data: products})
    }


 })

 //---------------------------------
app.listen(8000, ()=>{console.log("server is up and running")})


















//  const express = require('express')

// const app = express()
// const PORT = 8000

// app.get('/v1/product',(req,res) =>{
//     res.json({
//         version: 1,
//         products : ["product 1", "product 2", "product 4"]
//     })
// })

// app.get('/v2/products',(req,res) => {
//     res.json({
//         version: 1,
//         products:[
//         {id:1, name:"product 1",price: 100},
//         {id:2, name:"product 2",price: 70},
//         {id:3, name:"product 3",price: 30}
//         ]
//     })
// })

// app.listen(PORT, ()=>{console.log("server is up and running")})