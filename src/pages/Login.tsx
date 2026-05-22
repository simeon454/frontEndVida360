import { useState } from 'react'
import axios from 'axios'
import {
    Link,
    useNavigate
} from 'react-router-dom'

import './Login.css'

function Login() {

    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')

    async function login() {

        const usuario = {
            email,
            senha
        }

        try {
            const response = await axios.post(
                'http://localhost:8080/usuario/login',
                usuario
            )

            console.log('Resposta login:', response)

            const data = response.data
            const message = typeof data === 'string' ? data : (data.message || JSON.stringify(data))

            alert(message)

            if (message === 'Login realizado') {
                navigate('/logado')
            }
        } catch (error: any) {
            console.error('Erro no login:', error)
            if (error.response && error.response.data) {
                const errData = error.response.data
                const errMsg = typeof errData === 'string' ? errData : (errData.message || JSON.stringify(errData))
                alert('Erro: ' + errMsg)
            } else {
                alert('Erro ao conectar com o servidor. Verifique se o backend está rodando em http://localhost:8080')
            }
        }
    }

    return (

        <div className="login-pagina">

            <div className="login-card">

                <h1>
                    Bem-vindo - Alunos
                </h1>

                <p>
                    Faça login para continuar
                </p>

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Senha"
                    value={senha}
                    onChange={(e) => setSenha(e.target.value)}
                />

                <button onClick={login}>
                    Entrar
                </button>

                <Link to="/cadastro">
                    Criar conta
                </Link>

            </div>

        </div>
    )
}

export default Login