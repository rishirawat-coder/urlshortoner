const expres = require('express');
const app  = express();
const nanoid = require('nanoid'); 
const port  = 4500;

const URL = require('./models/db');

app.use(expres.json());

app.post("/shorten" , async(req,res ) =>{
  const{orginalUrl} = req.body;

  const shortCode = nanoid.nanoid(7);
  const newUrl = new URL.create({
    originalUrl: orginalUrl,
    shortCode: shortCode
  });

res.json({
  shortUrl: `http://localhost:${port}/${shortCode}`,
  originalUrl: orginalUrl

})




}) 

app.get("/:urlcode" , async(req,res)=>{
  const{urlcode} =req.params;
  const urlRecord = await URL.findOne({shortCode:urlcode});
  
  res.redirect(urlRecord.originalUrl);
})





