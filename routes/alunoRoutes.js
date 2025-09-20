import express from 'express'
import { listarAlunos } from '../controllers/alunocontroller.js'

const alunosRoutes = express.Router()

alunosRoutes.get('/alunos' , async (req, res) => {
    try {
        const alunos = await listarAlunos()
        res.render('alunos' , {alunos})
    }
    catch (err) {
        console.error(err)
        res.status(500).send('Erro ao listar alunos')
    }
})

export default alunosRoutes



