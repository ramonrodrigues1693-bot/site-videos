"use client"

import { useEffect, useState } from "react"

export default function UploadPage() {

  const [user, setUser] = useState("")

  const [video, setVideo] =
    useState<File | null>(null)
    const [descricao, setDescricao] =
  useState("")

  useEffect(() => {

    const usuario =
  localStorage.getItem("user")

if (!usuario) {

  window.location.href = "/login"

} else {

  const dados =
    JSON.parse(usuario)

  setUser(dados.username)

}

  }, [])

  async function enviarVideo() {

    if (!video) {

      alert("Escolha um vídeo")

      return

    }

    const formData = new FormData()

    formData.append("video", video)
    formData.append(
  "descricao",
  descricao
)

formData.append(
  "usuario",
  user
)

    const resposta = await fetch(
      "/api/upload",
      {
        method: "POST",
        body: formData
      }
    )

    const resultado =
      await resposta.json()

    if (resultado.success) {

      alert("Vídeo enviado!")

      window.location.href = "/"

    } else {

      alert("Erro ao enviar")

    }

  }

  return (

    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-6">

      <h1 className="text-4xl font-bold">
        Upload de Vídeo
      </h1>

      <p>
        Logado como: {user}
      </p>

<textarea
  placeholder="Descrição do vídeo..."
  value={descricao}
  onChange={(e) =>
    setDescricao(e.target.value)
  }
  className="bg-zinc-900 p-4 rounded-xl w-80 h-32 resize-none"
/>
      <input
        type="file"
        accept="video/*"
        onChange={(e) => {

          if (e.target.files) {

            setVideo(
              e.target.files[0]
            )

          }

        }}
      />

      <button
        onClick={enviarVideo}
        className="bg-white text-black px-6 py-3 rounded-xl font-bold"
      >
        Enviar Vídeo
      </button>

    </main>

  )

}