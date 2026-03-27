import express from 'express'
import dotenv from 'dotenv'
import connectDB from './db/index.js'
import app from './app.js'
dotenv.config()
const PORT = process.env.PORT || 8000;


connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`server is running on port ${PORT}`)
        })
    })
    .catch((err) => { console.log('Mongo DB Connection Failed !!!', err) })






































// const app = express()
// ;(async()=>{
//     try {
//        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_Name}`)
//         app.on('error',(error)=>{
//             console.log('ERROR:', error)
//         })

//         app.listen(process.env.PORT,()=>{
//             console.log('App is listening on port', process.env.PORT)
//         })
//     } catch (error) {
//         console.error("Error:", error)
//     }
// })()