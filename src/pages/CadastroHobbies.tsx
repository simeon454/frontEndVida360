import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

import './Alunos.css'

function CadastroHobbies () {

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
            buscarHobbyPorId()
        }
    }, [id])

    async function buscarHobbyPorId() {
        const response = await axios.get(
            `http://localhost:8080/hobbies/${id}`
        )

        setNome(response.data.nome)
        setIdade(String(response.data.idade))
        setEmail(response.data.email)
        setTelefone(response.data.telefone)
        setTurma(response.data.turma)
        setStatus(response.data.status)
    }

    async function salvarHobby() {

        const hobby  = {
            nome,
            idade: Number(idade),
            email,
            telefone,
            turma,
            status
        }

        if (id) {
            await axios.put(
                `http://localhost:8080/hobbies/${id}`,
                hobby
            )

            alert('Hobby atualizado com sucesso!')
        } else {
            await axios.post(
                'http://localhost:8080/hobbies',
                hobby   
            )

            alert('Hobby cadastrado com sucesso!')
        }

        navigate('/hobbies/consulta')
    }

    return (
        <div className="hobbies-pagina">

            <div className="hobbies-container">

                <div className="hobbies-topo">

                    <div>
                        <h1>
                            {id ? 'Editar Hobby' : 'Cadastro de Hobby'}
                        </h1>

                        <p>
                            Preencha os dados do hobby abaixo
                        </p>
                    </div>

                    <button
                        className="hobbies-botao-voltar"
                        onClick={() => navigate('/hobbies/consulta')}
                    >
                        Consultar hobbies
                    </button>

                </div>

                <div className="hobbies-form-card hobbies-form-centralizado">

                    <h2>
                        {id ? 'Alterar informações' : 'Novo hobby  '}
                    </h2>

                    <div className="hobbies-formulario">

                        <input
                            type="text"
                            placeholder="Nome do hobby "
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
                            className="hobbies-botao-salvar"
                            onClick={salvarHobby}
                        >
                            {id ? 'Salvar alterações' : 'Cadastrar hobby '}
                        </button>

                        <button
                            className="hobbies-botao-cancelar"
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

export default CadastroHobbies