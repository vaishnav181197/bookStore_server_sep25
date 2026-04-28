//importing and configuring dotenv for environment variable access
require('dotenv').config()


//importing express.js module
const express=require('express')
const routes=require('./Routes/routes')
const cors=require('cors')
const multer=require('multer')


//creating server app instance
const app=express()

//importing mongodb connection
require('./Connection/connection')

//configuring cors to app
app.use(cors())
//configuring json middleware into app
app.use(express.json())
//configuring routes into app
app.use(routes)
//serving uploaded files to client side
app.use('/uploadImg',express.static('bookImages'))
//serving uploaded resumes to client side
app.use('/resumes',express.static('resumeFiles'))

// app.use((error, req, res, next) => {
//   if (error instanceof multer.MulterError) {
//     console.log('This is the rejected field ->', error.field);
//   }
//   // Handle other errors or continue
// });

//setting a specific port number
const PORT=process.env.PORT || 3000


//turning on listening mode of server , so it runs
app.listen(PORT,(error)=>{
    if(error){
        console.log(error)
    }
    else{
        console.log(`Server running at http://localhost:${PORT}`)
    }
})



