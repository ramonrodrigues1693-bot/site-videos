"use client"

import { useState } from "react"

export default function RegisterPage() {

  const [username, setUsername] = useState("")

  const [password, setPassword] = useState("")

  async function cadastrar() {

    const resposta = await fetch("/api/register", {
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

      alert("Conta criada!")

      window.location.href = "/login"

    } else {

      alert(resultado.error)

    }

  }

  return (

    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-4">

      <h1 className="text-4xl font-bold mb-6">
        Criar Conta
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
        onClick={cadastrar}
        className="bg-white text-black px-6 py-3 rounded-xl font-bold"
      >
        Criar Conta
      </button>

    </main>

  )

}