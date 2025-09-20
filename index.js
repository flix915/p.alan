import express from 'express'
const app = express()
import path from 'path'
import alunosRoutes from './routes/alunoRoutes.js'
import { fileURLToPath } from 'url'    

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.set('view engine' , 'ejs')
app.set("views" , path.join(__dirname, 'views'))
app.use(express.static(path.join(__dirname , 'public')))

app.use('/' , alunosRoutes)

app.listen(3000, () => console.log('Servidor ON'))