"use client"

import { useState } from "react"

export default function LoginPage() {

  const [username, setUsername] = useState("")

  const [password, setPassword] = useState("")

  async function entrar() {

    const resposta = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        username,
        password
      })
    })

    const resultado = await resposta.json()

    if (resultado.success) {

      localStorage.setItem(
  "user",
  JSON.stringify({
    username
  })
)

      alert("Login feito!")

      window.location.href = "/"

    } else {

      alert(resultado.error)

    }

  }

  return (

    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-4">

      <h1 className="text-4xl font-bold mb-6">
        Entrar
      </h1>

      <input
        type="text"
        placeholder="Usuário"
        className="bg-zinc-900 p-4 rounded-xl w-80"
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Senha"
        className="bg-zinc-900 p-4 rounded-xl w-80"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={entrar}
        className="bg-white text-black px-6 py-3 rounded-xl font-bold"
      >
        Entrar
      </button>

    </main>

  )

}