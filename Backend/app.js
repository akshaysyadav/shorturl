import express from "express";
const app = express();
import dotenv from "dotenv";
dotenv.config({ path: "./.env" });
import { nanoid } from "nanoid";
import connectDB from "./src/config/mongo.config.js";
import ShortUrl from "./src/models/shorturl.model.js";
import shortUrl from "./src/routes/shortUrl.routes.js";

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post("/api/create" , shortUrl);

app.get("/:id",async(req,res)=>{
  const {id} = req.params;
  const url = await ShortUrl.findOne({short_url:id})
  if(url){
    res.redirect(url.full_url)
  }
  else{
    res.status(404).send("Not found")
  }
})

app.listen(5000, () => {
  connectDB();
  console.log("Server is running on http://localhost:5000");
});
