  require ('dotenv').config ();
 const express = require ('express');
 const cors = require ('cors');
 const PORT = process.env.PORT;
  const connectDB = require ('./db');
 const auth = require ('./routes/authRoute');
 const users = require ('./routes/userRoutes');
 const files = require ('./routes/fileRoutes');
 const errorHandler = require ('./middlware/errorMiddleware')
 const app = express ();
//    MOUNTING EXPRESS AND CORS
 app.use (express.json ());
 app.use (cors ({
  origin: ['http://localhost:5173'],
  credentials: true
 }))
  connectDB ();
//    MOUNTING ROUTES
   app.use ('/auth',auth);
   app.use ('/users',users)
   app.use ('/files',files);
   //   ERRORHANDLER
   app.use (errorHandler);
 app.listen (PORT,() => {
    console.log (`Server running on Port ${PORT}`)
 });