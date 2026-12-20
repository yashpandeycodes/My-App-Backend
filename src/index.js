import 'dotenv/config';

import dbConnect from "./db/index.js";
import app from './app.js';


dbConnect()
.then(
app.listen(process.env.PORT,()=>{
  console.log(`App is listening on port ${process.env.PORT}`);
}))
.catch(err=>{
    console.error(`Error `,err);
})
