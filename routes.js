const express =require('express')
const procontroller=require('./Contollers/proController')

const router= express.Router()

router.post('/addproject',procontroller.addproject)
router.get('/getproject',procontroller.getproject)

module.exports=router