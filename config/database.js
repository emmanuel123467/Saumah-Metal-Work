const mongoose = require('mongoose');
// const URI = process.env.MONGO_DB_URI
mongoose.connect(process.env.MONGO_DB_URI)
.then(() => console.log('connected to databse sucessfully')) 
  .catch ((error) => console.log(error.message));
    

