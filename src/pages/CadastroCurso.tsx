import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

import './Metas.css'

function CadastroCurso () {
    const navigate = useNavigate()  
    const { id } = useParams()

    const [nome, setNome] = useState('')
    const [instituicao, setInstituicao] = useState('')
    const [cargaHoraria, setCargaHoraria] = useState('Trabalho')
    const [area, setArea] = useState('')
    const [nivel, setNivel] = useState('Baixa')
    const [status, setStatus] = useState('Pendente')

    useEffect(() => {
        if (id) {
            buscarCursoPorId()
        }   
    }, [id])

    async function buscarCursoPorId() {
        const response = await axios.get(
            `http://localhost:8080/cursos/${id}`
        )
        setNome(response.data.nome)
        setInstituicao(response.data.instituicao)
        setCargaHoraria(response.data.cargaHoraria)
        setArea(response.data.area)
        setNivel(response.data.nivel)
        setStatus(response.data.status)
    }

    async function salvarCurso() {
        const curso = {
            nome,
            instituicao,
            cargaHoraria,
            area,
            nivel,
            status
        }
        if (id) {
            await axios.put(
                `http://localhost:8080/cursos/${id}`,
                curso
            )
            alert('Curso atualizado com sucesso!')
        }
        else {
            await axios.post(
                'http://localhost:8080/cursos',
                curso
            )
            alert('Curso cadastrado com sucesso!')
        }

        navigate('/cursos/consulta')
    }

    return (
        <div className="cadastro-container">
            <h2>{id ? 'Editar Curso' : 'Cadastrar Curso'}</h2>
            <form onSubmit={(e) => { e.preventDefault(); salvarCurso() }}>
                <div className="form-group">
                    <label>Nome:</label>
                    <input
                        type="text"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label>Instituição:</label>
                    <input
                        type="text"
                        value={instituicao}
                        onChange={(e) => setInstituicao(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label>Carga Horária:</label>
                    <select
                        value={cargaHoraria}
                        onChange={(e) => setCargaHoraria(e.target.value)}
                    >
                        <option value="Trabalho">Trabalho</option>
                        <option value="Estudo">Estudo</option>
                        <option value="Lazer">Lazer</option>
                    </select>
                </div>
                <div className="form-group">
                    <label>Área:</label>
                    <input
                        type="text"
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label>Nível:</label>
                    <select
                        value={nivel}
                        onChange={(e) => setNivel(e.target.value)}
                    >
                        <option value="Baixa">Baixa</option>
                        <option value="Média">Média</option>
                        <option value="Alta">Alta</option>
                    </select>
                </div>
                <div className="form-group">
                    <label>Status:</label>
                    <select
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                    >
                        <option value="Pendente">Pendente</option>  
                        <option value="Em Andamento">Em Andamento</option>
                        <option value="Concluído">Concluído</option>
                    </select>
                </div>
                <button type="submit">{id ? 'Atualizar' : 'Cadastrar'}</button>
            </form>
        </div>
    )
}

export default CadastroCurso