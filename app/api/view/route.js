import fs from "fs"
import path from "path"

export async function POST(req) {

  const { id } =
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

  if (video) {

    video.views += 1

  }

  fs.writeFileSync(
    jsonPath,
    JSON.stringify(videos, null, 2)
  )

  return Response.json({
    success: true
  })

}