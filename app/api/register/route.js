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

    const existe = users.find(
      (u) => u.username === username
    )

    if (existe) {

      return Response.json({
        error: "Usuário já existe"
      })

    }

    users.push({
      username,
      password
    })

    fs.writeFileSync(
      usersPath,
      JSON.stringify(users, null, 2)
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