const mongoose = require("mongoose")
mongoose.connect("mongodb://127.0.0.1:27017/urlRecord")
  .then(() => console.log("MongoDB connected: urlRecord"))
  .catch(err => {
    console.error("MongoDB connection error:", err.message || err);

  });


const urlSchema = new mongoose.Schema({
  originalUrl: String,   
  shortCode: String    
});



module.exports = mongoose.model("Url", urlSchema);