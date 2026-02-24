
import express from 'express'
import dotenv from 'dotenv/config'
import ApiRoutes from './Routes/index.js'

const app = express();

const PORT = process.env.PORT || 30001;

app.use(express.urlencoded({extended:true}))

app.use('/api/v1/', ApiRoutes);

app.get('/', (req, res) => {
    res.json({
        success:true,
        message:`Server started at PORT No:${PORT}`
    })
})


app.listen(PORT, ()=> console.log(`Server started at PORT No:${PORT}`))