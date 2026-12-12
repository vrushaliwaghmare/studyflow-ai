import 'dotenv/config';
import { fileURLToPath } from 'node:url';
import express from'express';import mongoose from'mongoose';import cors from'cors';import helmet from'helmet';import rateLimit from'express-rate-limit';import cookieParser from'cookie-parser';import routes from'./routes/index.js';
const app=express();
if (process.env.RENDER === 'true') app.set('trust proxy', 1);
app.use(helmet());app.use(cors({origin:process.env.CLIENT_URL||'http://localhost:5173',credentials:true}));app.use(express.json({limit:'30kb'}));app.use(cookieParser());app.use('/api/auth',rateLimit({windowMs:15*60*1000,limit:30,standardHeaders:true,legacyHeaders:false}));app.get('/api/health',(_req,res)=>res.json({status:'ok',service:'studyflow-api'}));app.use('/api',routes);
app.use('/api', (_req, res) => res.status(404).json({ message: 'API route not found.' }));
if (process.env.NODE_ENV === 'production') {
  const clientDirectory = fileURLToPath(new URL('../../client/dist/', import.meta.url));
  app.use(express.static(clientDirectory));
  app.get('*', (_req, res) => res.sendFile('index.html', { root: clientDirectory }));
}
app.use((err:any,_req:express.Request,res:express.Response,_next:express.NextFunction)=>{if(err?.name==='ZodError')return res.status(400).json({message:err.issues?.[0]?.message||'Invalid input.'});if(err?.code===11000)return res.status(409).json({message:'That record already exists.'});if(err?.name==='CastError')return res.status(400).json({message:'Invalid record identifier.'});console.error(err);res.status(500).json({message:process.env.NODE_ENV==='production'?'Unexpected server error.':'Unexpected server error.',...(process.env.NODE_ENV==='development'?{detail:err.message}:{})})});const port=Number(process.env.PORT||4000);if(!process.env.MONGODB_URI)console.warn('MONGODB_URI is not set. Add it to server/.env before starting the API.');else mongoose.connect(process.env.MONGODB_URI).then(()=>{console.log('Connected to MongoDB');app.listen(port,()=>console.log(`StudyFlow API listening on ${port}`))}).catch(err=>{console.error('MongoDB connection failed:',err.message);process.exit(1)});export default app;
