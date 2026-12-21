import cookieParser from 'cookie-parser';
import express from 'express';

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

export default app;