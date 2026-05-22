import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'

import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import Logado from './pages/Logado'

import CadastroAluno from './pages/CadastroAlunos'
import ConsultaAlunos from './pages/ConsultaAlunos'
import CadastroTarefas from './pages/CadastroTarefas'
import ConsultaTarefa from './pages/ConsultaTarefas'

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />

        <Route
          path="/cadastro"
          element={<Cadastro />}
        />

        <Route
          path="/logado"
          element={<Logado />}
        />

        <Route
          path="/alunos/cadastro"
          element={<CadastroAluno />}
        />

        <Route
          path="/alunos/consulta"
          element={<ConsultaAlunos />}
        />

        <Route
          path="/alunos/editar/:id"
          element={<CadastroAluno />}
        />

        <Route
          path="/tarefas/consulta"
          element={<ConsultaTarefa />}
        />

        <Route
          path="/tarefas/cadastro"
          element={<CadastroTarefas />}
        />
        
        <Route
          path="/tarefas/editar/:id"
          element={<CadastroTarefas />}
        />
      </Routes>

    </BrowserRouter>
  )
}

export default App