import express from 'express'
import path,{dirname}from 'path'
import {fileURLToPath} from 'url'
import authRoutes from './routes/authRoutes.js'
import todoRoutes from './routes/todoRoutes.js'
import authMiddleware from './middlewares/authMiddleware.js'




const app = express()   
const PORT= process.env.PORT||5000    

//get the fiule path from the URL  ofthe current module

const __filename = fileURLToPath(import.meta.url)

//get the directory name from the file path

const __dirname = dirname(__filename)

app.use(express.json())
//serves the HTML ffiel fromt eh /public directory
//tells exrpes to serve all files from teh public folder as static assetse
app.use(express.static(path.join(__dirname,'../public')))
// serving up the HTML  file from the /public directory

app.get('/',(req,res)=>{

    res.sendFile(path.join(__dirname,'../public','index.html'))
})

app.use('/auth', authRoutes)
app.use('/todos',authMiddleware, todoRoutes)


app.listen(PORT,()=>{console.log(`server is running on port ${PORT}`)})