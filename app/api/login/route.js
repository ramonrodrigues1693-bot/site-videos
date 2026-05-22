import fs from "fs"
import path from "path"

export async function POST(req) {

  try {

    const { username, password } =
      await req.json()

    const usersPath = path.join(
      process.cwd(),
      "users",
      "users.json"
    )

    const usersData = fs.readFileSync(
      usersPath,
      "utf-8"
    )

    const users = JSON.parse(usersData)

    const user = users.find(
      (u) =>
        u.username === username &&
        u.password === password
    )

    if (!user) {

      return Response.json({
        error: "Usuário ou senha inválidos"
      })

    }

    return Response.json({
      success: true
    })

  } catch {

    return Response.json({
      error: "Erro no servidor"
    })

  }

}