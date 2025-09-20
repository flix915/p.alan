import pool from '../db/connection.js'

export const listarAlunos = async (rec , res) => {
    try {
        const sql = "SELECT * FROM aluno"
        const [alunos] = await pool.query(sql)

        return alunos 
        
    }
    catch (err) {
        console.error('erro ao listar alunos:', err)
        throw err
    }
}

