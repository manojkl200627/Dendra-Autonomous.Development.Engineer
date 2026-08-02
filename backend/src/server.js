import app from './app.js'
import dotenv from 'dotenv'
dotenv.config()

const PORT = process.env.POORT

app.listen(PORT , ()=>{
    console.log(`Running Server @ ${PORT}`)
})