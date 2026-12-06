import express, { Application } from 'express';
import cors from 'cors'
import config from './config';
import cookieParser from 'cookie-parser';
import httpStatus from 'http-status'
const app : Application = express();
app.use(cors({
    origin: config.frontend_url,
    credentials: true
}));



// Enable URL-encoded form data parsing 
app.use(express.urlencoded({extended: true}));

app.use(express.json());
app.use(cookieParser());



app.get("/", (req, res) => {
  res.status(httpStatus.OK).json({
    success: true,
    message: "Prime care server is running 😊",
  });
});




export default app;