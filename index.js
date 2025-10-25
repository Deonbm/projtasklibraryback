require('dotenv').config()
const express=require('express')
const cors= require('cors')
require('./BaseConnection')
const router=require('./routes')

const proServer= express()
proServer.use(cors())
proServer.use(express.json())
proServer.use(router)

port= 3000||process.env.port

proServer.listen(port,()=>{
    console.log(`ProServer Running Successfully at port ${port}` );
    
})

proServer.get('/',(req,res)=>{
    res.status(200).send(`<h2>Prosever Running Alright<h2/>`)
})