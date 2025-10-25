const mongoose= require('mongoose')

const connectstring= process.env.BaseURL

mongoose.connect(connectstring).then(res=>{
    console.log('Database Connected Sucessfully');
    
}).catch(err=>{
    console.log('Dtabase Connection failed');
    
})