import cookieParser from 'cookie-parser';
import express from 'express';
import cors from 'cors';

const app=express();

app.use(cors({
    orgin:process.env.CORS_ORIGIN
}));

app.use(express.json({
    limit:"1mb"
}))

app.use(express.urlencoded())

app.use(cookieParser())

app.use(express.static("public"))

import userRouter from './routes/users.route.js';

app.use("/api/v1/users",userRouter)


export default app;