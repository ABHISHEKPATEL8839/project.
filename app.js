import express from 'express'
import route from "./routes/allroute.js";
import { port } from './config/conn.js';
import cors from 'cors'
import Path from 'path'
let app=express()
const root = Path.join(Path.resolve()+"/dist");
app.use(express.static(root));
app.use(express.json()); 
app.use(express.urlencoded({ extended: true })); 
app.use(cors())
app.use(route)

app.get('/{*splat}', (req, res)=>{
    res.sendFile("index.html", {root})
})
app.listen(port,()=>{
    console.log("server running to port------------",port)
})