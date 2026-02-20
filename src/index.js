import express from 'express';
import {config} from 'dotenv';
import bodyParser from 'body-parser';
import authRoutes from './routes/auth.routes.js';
import empRoutes from './routes/emp.routes.js';
import './lib/db.js';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import seedAdmin from './utlis/seedAdmin.js';

config();
const app = express();
const Port = process.env.PORT;


app.use(bodyParser.json());
app.use(cors());
app.use(helmet());
app.use(cookieParser());


app.use('/CamlinHR/auth',authRoutes);
app.use('/CamlinHR/employee',empRoutes);

app.listen(Port,async()=>{
    console.log(`server is listening on Port ${Port}`);
    await seedAdmin();
})

