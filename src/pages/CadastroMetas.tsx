import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

import './Alunos.css'

function CadastroMetas () {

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
            buscarMetaPorId()
        }
    }, [id])

    async function buscarMetaPorId() {
        const response = await axios.get(
            `http://localhost:8080/metas/${id}`
        )

        setNome(response.data.nome)
        setIdade(String(response.data.idade))
        setEmail(response.data.email)
        setTelefone(response.data.telefone)
        setTurma(response.data.turma)
        setStatus(response.data.status)
    }

    async function salvarMeta() {

        const meta = {
            nome,
            idade: Number(idade),
            email,
            telefone,
            turma,
            status
        }

        if (id) {
            await axios.put(
                `http://localhost:8080/metas/${id}`,
                meta    
            )

            alert('Meta atualizada com sucesso!')
        } else {
            await axios.post(
                'http://localhost:8080/metas',
                meta   
            )

            alert('Meta cadastrada com sucesso!')
        }

        navigate('/metas/consulta')
    }

    return (
        <div className="metas-pagina">

            <div className="metas-container">

                <div className="metas-topo">

                    <div>
                        <h1>
                            {id ? 'Editar Meta' : 'Cadastro de Meta'}
                        </h1>

                        <p>
                            Preencha os dados da meta abaixo
                        </p>
                    </div>

                    <button
                        className="metas-botao-voltar"
                        onClick={() => navigate('/metas/consulta')}
                    >
                        Consultar metas
                    </button>

                </div>

                <div className="metas-form-card metas-form-centralizado">

                    <h2>
                        {id ? 'Alterar informações' : 'Nova meta'}
                    </h2>

                    <div className="metas-formulario">

                        <input
                            type="text"
                            placeholder="Nome da meta"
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
                            className="metas-botao-salvar"
                            onClick={salvarMeta}
                        >
                            {id ? 'Salvar alterações' : 'Cadastrar meta'}
                        </button>

                        <button
                            className="metas-botao-cancelar"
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

export default CadastroMetas