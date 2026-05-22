import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

import './Alunos.css'

function CadastroTarefas () {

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
            buscarTarefaPorId()
        }
    }, [id])

    async function buscarTarefaPorId() {
        const response = await axios.get(
            `http://localhost:8080/tarefas /${id}`
        )

        setNome(response.data.nome)
        setIdade(String(response.data.idade))
        setEmail(response.data.email)
        setTelefone(response.data.telefone)
        setTurma(response.data.turma)
        setStatus(response.data.status)
    }

    async function salvarTarefa() {

        const tarefa = {
            nome,
            idade: Number(idade),
            email,
            telefone,
            turma,
            status
        }

        if (id) {
            await axios.put(
                `http://localhost:8080/tarefas /${id}`,
                tarefa
            )

            alert('Tarefa atualizada com sucesso!')
        } else {
            await axios.post(
                'http://localhost:8080/tarefas ',
                tarefa     
            )

            alert('Tarefa cadastrada com sucesso!')
        }

        navigate('/tarefas/consulta')
    }

    return (
        <div className="tarefas-pagina">

            <div className="tarefas-container">

                <div className="tarefas-topo">

                    <div>
                        <h1>
                            {id ? 'Editar Tarefa' : 'Cadastro de Tarefa'}
                        </h1>

                        <p>
                            Preencha os dados da tarefa abaixo
                        </p>
                    </div>

                    <button
                        className="tarefas-botao-voltar"
                        onClick={() => navigate('/tarefas/consulta')}
                    >
                        Consultar tarefas
                    </button>

                </div>

                <div className="tarefas-form-card tarefas-form-centralizado">

                    <h2>
                        {id ? 'Alterar informações' : 'Nova tarefa'}
                    </h2>

                    <div className="tarefas-formulario">

                        <input
                            type="text"
                            placeholder="Nome da tarefa"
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
                            className="tarefas-botao-salvar"
                            onClick={salvarTarefa}
                        >
                            {id ? 'Salvar alterações' : 'Cadastrar tarefa'}
                        </button>

                        <button
                            className="tarefas-botao-cancelar"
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

export default CadastroTarefas