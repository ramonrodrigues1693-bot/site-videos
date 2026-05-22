import fs from "fs"
import path from "path"

export async function POST(req) {

  try {

    const formData =
      await req.formData()

    const video =
      formData.get("video")
      const descricao =
  formData.get("descricao")

const usuario =
  formData.get("usuario")

    if (!video) {

      return Response.json({
        error: "Sem vídeo"
      })

    }

    const bytes =
      await video.arrayBuffer()

    const buffer =
      Buffer.from(bytes)

    const nomeVideo =
      Date.now() + "-" + video.name

    const caminhoVideo = path.join(
      process.cwd(),
      "public",
      "uploads",
      nomeVideo
    )

    fs.writeFileSync(
      caminhoVideo,
      buffer
    )

    const jsonPath = path.join(
      process.cwd(),
      "data",
      "videos.json"
    )

    const jsonData = fs.readFileSync(
      jsonPath,
      "utf-8"
    )

    const videos =
      JSON.parse(jsonData)

    videos.unshift({
  id: Date.now(),
  arquivo: nomeVideo,
  likes: 0,
  views: 0,
  usuario,
  descricao
})

    fs.writeFileSync(
      jsonPath,
      JSON.stringify(videos, null, 2)
    )

    return Response.json({
      success: true
    })

  } catch {

    return Response.json({
      error: "Erro no servidor"
    })

  }

}