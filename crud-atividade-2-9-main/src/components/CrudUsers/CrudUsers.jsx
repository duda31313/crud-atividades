import { useState } from "react";
import "./CrudUsers.css";

export default function CrudUsers() {
  const [users, setUsers] = useState([])
  const [form, setForm] = useState({ nome: "", sobrenome: "", email: "", senha: "" })

  function gerarId() {
    return Date.now() + Math.floor(Math.random() * 1000)
  }
  
  function limparForm() {
    setForm({ id: null, nome: "", sobrenome: "", email: "", senha: "" })
  }

  function adicionarUser() {
    const novo = {
      id: gerarId(),
      nome: form.nome,
      sobrenome: form.sobrenome,
      email: form.email,
      senha: form.senha
    }

    setUsers([novo, ...users])
    setForm({ nome: "", sobrenome: "", email: "", senha: "" })
  }

  function atualizarUser() {
    setUsers(users.map((u) => (
      u.id === form.id ? { ...u, nome: form.nome, sobrenome: form.sobrenome, email: form.email, senha: form.senha } : p
    )
  )
)
limparForm()
  }

  function onSubmit(e) {
    e.preventDefault()
    if (form.id == null) adicionarUser()
      else atualizarUser()
  }

  function editarUser(usuario) {
    setForm({ id: usuario.id, nome: usuario.nome, sobrenome: usuario.sobrenome, email: usuario.email, senha: usuario.senha })
  }

  function removerUser(id) {
    setUsers(users.filter((u) => u.id !== id))
  }

  return (
    <section className="crud">
      <h2>Cadastro de Users</h2>

      <form className="produto-form" onSubmit={onSubmit}>
        <div className="linha">
          <label>
            Nome
            <input
              name="nome"
              value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
              placeholder="Seu nome aqui"
            />
          </label>

          <label>
            Sobrenome
            <input
              name="sobrenome"
              value={form.sobrenome}
              onChange={(e) => setForm({ ...form, sobrenome: e.target.value })}
              placeholder="Seu sobrenome"
            />
          </label>

          <label>
            E-mail
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="E-mail"
            />
          </label>

          <label>
            Senha
            <input
              name="senha"
              value={form.senha}
              type="password"
              onChange={(e) => setForm({ ...form, senha: e.target.value })}
              placeholder="Senha"
            />
          </label>
        </div>

        <div className="botoes">
          <button type="submit" className="btn primario">
            {form.id == null ? "Adicionar usuário" : "Salvar alterações"}
          </button>

          {form.id != null && (
            <button type="button" className="btn secundario" onClick={limparForm}>
              Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="lista">
        {users.length === 0 ? (
          <p className="vazio">Nenhum usuário cadastrado.</p>
        ) : (
          <ul>
            {users.map((u) => (
              <li key={u.id}>
                <span>
                  {u.nome} {u.sobrenome} – {u.email}
                </span>
                <div className="acoes">
                  <button className="btn" onClick={() => editarUser(u)}>Editar</button>
                  <button className="btn perigo" onClick={() => removerUser(u.id)}>Remover</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
