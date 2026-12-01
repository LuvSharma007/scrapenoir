import express from 'express'
import cors from 'cors';
import { fromNodeHeaders, toNodeHandler } from 'better-auth/node';
import { auth } from './lib/auth.js';

const app = express()

const allowedOrigins = ['http://localhost:3000']

app.use(
  cors({
    origin: function (origin,cb){
      if(!origin) return cb(null,true)
        
        if(allowedOrigins.indexOf(origin) !==-1){
          cb(null,true);
        }else{
          cb(new Error("Not allowed by CORS"))
        }
      },
      methods:["GET","POST","PUT","DELETE"],
      credentials:true
    })
  )
  
app.all('/api/auth/*splat', toNodeHandler(auth));

app.get("/api/me", async (req, res) => {
  const session = await auth.api.getSession({
    headers: fromNodeHeaders(req.headers),
  });
  return res.json(session);
});


app.use(express.json())


app.get('/',async(req,res)=>{
  return res.json("server up!!")
})

export default app