import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

import './Alunos.css'

function CadastroEventos () {

    const navigate = useNavigate()
    const { id } = useParams()

    const [nome, setNome] = useState('')
    const [idade, setIdade] = useState('')
    const [email, setEmail] = useState('')
    const [telefone, setTelefone] = useState('')
    const [turma, setTurma] = useState('')
    const [status, setStatus] = useState('Ativo')

    useEffect(() => {
        if (id) {
            buscarEventoPorId()
        }
    }, [id])

    async function buscarEventoPorId() {
        const response = await axios.get(
            `http://localhost:8080/eventos/${id}`
        )

        setNome(response.data.nome)
        setIdade(String(response.data.idade))
        setEmail(response.data.email)
        setTelefone(response.data.telefone)
        setTurma(response.data.turma)
        setStatus(response.data.status)
    }

    async function salvarEvento() {

        const evento = {
            nome,
            idade: Number(idade),
            email,
            telefone,
            turma,
            status
        }

        if (id) {
            await axios.put(
                `http://localhost:8080/eventos/${id}`,
                evento
            )

            alert('Evento atualizado com sucesso!')
        } else {
            await axios.post(
                'http://localhost:8080/eventos',
                evento   
            )

            alert('Evento cadastrado com sucesso!')
        }

        navigate('/eventos/consulta')
    }

    return (
        <div className="eventos-pagina">

            <div className="eventos-container">

                <div className="eventos-topo">

                    <div>
                        <h1>
                            {id ? 'Editar Evento' : 'Cadastro de Evento'}
                        </h1>

                        <p>
                            Preencha os dados do evento abaixo
                        </p>
                    </div>

                    <button
                        className="eventos-botao-voltar"
                        onClick={() => navigate('/eventos/consulta')}
                    >
                        Consultar eventos
                    </button>

                </div>

                <div className="eventos-form-card eventos-form-centralizado">

                    <h2>
                        {id ? 'Alterar informações' : 'Novo evento'}
                    </h2>

                    <div className="eventos-formulario">

                        <input
                            type="text"
                            placeholder="Nome do aluno"
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                        />

                        <input
                            type="number"
                            placeholder="Idade"
                            value={idade}
                            onChange={(e) => setIdade(e.target.value)}
                        />

                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Telefone"
                            value={telefone}
                            onChange={(e) => setTelefone(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Turma"
                            value={turma}
                            onChange={(e) => setTurma(e.target.value)}
                        />

                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                        >
                            <option value="Ativo">Ativo</option>
                            <option value="Inativo">Inativo</option>
                            <option value="Transferido">Transferido</option>
                        </select>

                        <button
                            className="eventos-botao-salvar"
                            onClick={salvarEvento}
                        >
                            {id ? 'Salvar alterações' : 'Cadastrar evento'}
                        </button>

                        <button
                            className="eventos-botao-cancelar"
                            onClick={() => navigate('/logado')}
                        >
                            Voltar ao painel
                        </button>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default CadastroEventos