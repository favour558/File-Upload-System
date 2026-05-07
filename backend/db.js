   const mongoose = require ('mongoose')
 async function connectDB() {
     try {
        const conn = await mongoose.connect (process.env.MONGO_URL);
        console.log (`mongoDB Connected🔥: ${conn.connection.host}`)
     }catch (error) {
       console.log (`MongoDB connection failed: ${error.message}`);
        process.exit (1);
     }
   };
   module.exports = connectDB