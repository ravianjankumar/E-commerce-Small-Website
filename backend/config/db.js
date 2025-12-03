import mongoose from "mongoose";

export const connectDB = async () => 
    { //When an async function is called, it implicitly returns a promise. If a value is returned from the function, the promise resolves with that value. If an error is thrown, the promise rejects with the error. Inside an async function, the await keyword can be used to pause execution until a promise settles (either resolves or rejects), simplifying the handling of asynchronous operations. 
    try{
     const conn = await mongoose.connect(process.env.MONGO_URL);
     console.log(`MongoDB Connected: ${conn.connection.host}`);
    }catch(error){
   console.error(`Error: ${error.message}`);
   process.exit(1);//process code 1 code means exit with failure, 0 means success
    }
}