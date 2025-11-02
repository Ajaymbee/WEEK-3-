import  express  from "express";
import { connectDB } from "./database.js";
import router from '../crudinexpress/router/router.js'

const app = express();

app.use(express.json());

app.use(express.urlencoded({ extended: true }));
await connectDB();

app.use('/',router)



app.listen(3001, () => {
    console.log('running ');
    
})