import fs from "fs"
import path from "path"

export async function GET() {

  const jsonPath = path.join(
    process.cwd(),
    "data",
    "videos.json"
  )

  const jsonData = fs.readFileSync(
    jsonPath,
    "utf-8"
  )

  const videos = JSON.parse(jsonData)

  return Response.json(videos)

}