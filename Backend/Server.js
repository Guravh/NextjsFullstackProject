import express from'express';
import cors from 'cors';
import productRoutes from './Routes/productRoutes.js';
const app =express()
app.use(express.json());
app.use(cors());
app.use("/images", express.static("Public/Images"));
app.use("/shop",productRoutes );
const port = process.env.PORT || 4000;
app.listen(port,()=>{
    console.log(`listening on port ${port}`);
})
app.get("/",(req,res)=>{
    res.send('API working');
})