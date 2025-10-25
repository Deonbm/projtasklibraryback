const mongoose =require('mongoose')

const projSchema= new mongoose.Schema({
    projname:{
        type:String,
        required:true
    },
    projmanager:{
        type:String,
        required:true
    },
    teammembers:{
        type:[String],
        required:true
    },
    startdate:{
        type:Date,
        required:true
    },
    enddate:{
        type:String,
        required:true
    },
    status:{
        type:String,
        enum:['Pending','Inprogress','Completed'],
        default:'Inprogress'
    },
    budget:{
        type:Number,
        required:true
    }
})

const projects= mongoose.model('projects',projSchema)

module.exports=projects