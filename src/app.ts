import express, { Application } from 'express';
import cors from 'cors'
import config from './config';
import cookieParser from 'cookie-parser';
import httpStatus from 'http-status'
import { notFound } from './middleware/notFound'; 
import { AuthRoutes } from './modules/auth/auth.routes';
const app : Application = express();
app.use(cors({
    origin: config.frontend_url,
    credentials: true
}));



// Enable URL-encoded form data parsing 
app.use(express.urlencoded({extended: true}));


// Middleware to parse JSON bodies
app.use(express.json());
app.use(cookieParser());

// auth route 

app.use('/api/v1/auth', AuthRoutes)
 

// Basic Route
app.get("/", (req, res) => {
  res.status(httpStatus.OK).json({
    success: true,
    statusCode: httpStatus.OK,
    message: "Prime care server is running... 😊",
  });
});


// global error and not found route
app.use(notFound);


export default app;