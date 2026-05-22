import fs from "fs"
import path from "path"

export async function POST(req) {

  try {

    const { id, liked } =
      await req.json()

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

    const video =
      videos.find(
        (v) => v.id === id
      )

    if (!video) {

      return Response.json({
        error: "Vídeo não encontrado"
      })

    }

    if (liked) {

      video.likes += 1

    } else {

      video.likes -= 1

      if (video.likes < 0) {
        video.likes = 0
      }

    }

    fs.writeFileSync(
      jsonPath,
      JSON.stringify(videos, null, 2)
    )

    return Response.json({
      success: true,
      likes: video.likes
    })

  } catch (error) {

    return Response.json({
      error: "Erro no servidor"
    })

  }

}