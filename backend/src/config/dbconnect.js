import mongoose from 'mongoose'

const connectDB = async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("MONGO_CONNECTED_BOSS")
    }catch(e){
        console.log(e)
    }
}

export default connectDB