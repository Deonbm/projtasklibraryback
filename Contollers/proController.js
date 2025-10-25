const projects= require('../Models/projModel')


exports.addproject=async(req,res)=>{
    const{projname,projmanager,teammembers,startdate,enddate,status,budget}=req.body
    
    try {
        const newproject= new projects({projname,projmanager,teammembers,startdate,enddate,status,budget})

    await newproject.save()

    res.status(200).json({message:'Project Added Successfully',newproject})
    } catch (error) {
        res.status(500).json({message:'Adding Project failed',error})
    }

}

exports.getproject=async(req,res)=>{
    try {
        const project = await projects.find()
        res.status(200).json({message:'Got all Task',project})
    } catch (error) {
        res.status(500).json('Not able to get project')
    }
}