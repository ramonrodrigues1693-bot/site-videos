"use client"

import {
  useEffect,
  useRef,
  useState
} from "react"

export default function Home() {

  const [user, setUser] = useState("")

  const [videos, setVideos] =
    useState<any[]>([])

  const videoRefs =
    useRef<(HTMLVideoElement | null)[]>([])

  useEffect(() => {

    const usuario =
      localStorage.getItem("user")

    if (usuario) {

      const dados =
        JSON.parse(usuario)

      setUser(dados.username)

    }

    carregarVideos()

  }, [])

  async function carregarVideos() {

    const resposta =
      await fetch("/api/videos")

    const dados =
      await resposta.json()

    setVideos(dados)

    setTimeout(() => {

      observarVideos()

    }, 500)

  }

  function observarVideos() {

    const observer =
      new IntersectionObserver(

        (entries) => {

          entries.forEach((entry) => {

            const video =
              entry.target as HTMLVideoElement

            if (
              entry.isIntersecting
            ) {

              video.play()
  
            } else {

              video.pause()

            }

          })

        },

        {
          threshold: 0.7
        }

      )

    videoRefs.current.forEach(
      (video) => {

        if (video) {

          observer.observe(video)

        }

      }
    )

  }

  useEffect(() => {

    const handleWheel = (
      event: WheelEvent
    ) => {

      event.preventDefault()

      const sections =
        document.querySelectorAll(
          ".video-section"
        )

      let current = 0

      sections.forEach(
        (section, index) => {

          const rect =
            section.getBoundingClientRect()

          if (
            rect.top >= -100 &&
            rect.top <= 100
          ) {

            current = index

          }

        }
      )

      let next = current

      if (event.deltaY > 0) {

        next = current + 1

      } else {

        next = current - 1

      }

      if (
        next >= 0 &&
        next < sections.length
      ) {

        sections[next].scrollIntoView({
          behavior: "smooth"
        })

      }

    }

    const handleKey = (
      event: KeyboardEvent
    ) => {

      const sections =
        document.querySelectorAll(
          ".video-section"
        )

      let current = 0

      sections.forEach(
        (section, index) => {

          const rect =
            section.getBoundingClientRect()

          if (
            rect.top >= -100 &&
            rect.top <= 100
          ) {

            current = index

          }

        }
      )

      let next = current

      if (
        event.key === "ArrowDown"
      ) {

        next = current + 1

      }

      if (
        event.key === "ArrowUp"
      ) {

        next = current - 1

      }

      if (
        next >= 0 &&
        next < sections.length
      ) {

        sections[next].scrollIntoView({
          behavior: "smooth"
        })

      }

    }

    window.addEventListener(
      "wheel",
      handleWheel,
      { passive: false }
    )

    window.addEventListener(
      "keydown",
      handleKey
    )

    return () => {

      window.removeEventListener(
        "wheel",
        handleWheel
      )

      window.removeEventListener(
        "keydown",
        handleKey
      )

    }

  }, [videos])

  function logout() {

    localStorage.removeItem("user")

    window.location.reload()

  }

  return (

    <main className="bg-black">

      <div className="fixed top-0 left-0 w-full z-50 flex justify-between items-center p-4 bg-black/70 text-white">

        <h1 className="text-2xl font-bold">
          Shorts
        </h1>

        {user ? (

          <div className="flex gap-4 items-center">

            <p>{user}</p>

            <a
              href="/upload"
              className="bg-white text-black px-4 py-2 rounded-xl"
            >
              Upload
            </a>

            <button
              onClick={logout}
              className="bg-red-500 px-4 py-2 rounded-xl"
            >
              Sair
            </button>

          </div>

        ) : (

          <div className="flex gap-3">

            <a
              href="/login"
              className="bg-white text-black px-4 py-2 rounded-xl"
            >
              Entrar
            </a>

            <a
              href="/register"
              className="bg-zinc-700 text-white px-4 py-2 rounded-xl"
            >
              Register
            </a>

          </div>

        )}

      </div>

      {videos.map((video, index) => (

        <section
  key={index}
  className="video-section h-screen flex items-center justify-center"
>

          <div className="relative bg-gradient-to-t from-black/60 to-transparent">

  <video
    ref={(el) => {
      videoRefs.current[index] = el
    }}
    src={`/uploads/${video.arquivo}`}
    muted
    playsInline
    controls
    onTimeUpdate={async (
  event
) => {

  const elemento =
    event.currentTarget

  const porcentagem =

    (elemento.currentTime /
      elemento.duration) * 100

  if (
    porcentagem >= 99 &&
    !elemento.dataset.viewed
  ) {

    elemento.dataset.viewed = "true"

    await fetch("/api/view", {
      method: "POST",
      headers: {
        "Content-Type":
          "application/json"
      },
      body: JSON.stringify({
        id: video.id
      })
    })

    video.views += 1

    setVideos([...videos])

    setTimeout(() => {

      elemento.currentTime = 0

      elemento.play()

      delete elemento.dataset.viewed

    }, 300)

  }

}}
    className="h-screen max-h-[92vh] rounded-2xl"
  />

  <div className="absolute right-4 bottom-24 flex flex-col gap-6 text-white">

    <button
      onClick={async () => {

        const likedVideos =
          JSON.parse(
            localStorage.getItem("likedVideos")
            || "[]"
          )

        const jaCurtido =
          likedVideos.includes(video.id)

        await fetch("/api/like", {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json"
          },
          body: JSON.stringify({
            id: video.id,
            liked: !jaCurtido
          })
        })

        if (jaCurtido) {

          const novosLikes =
            likedVideos.filter(
              (id: number) =>
                id !== video.id
            )

          localStorage.setItem(
            "likedVideos",
            JSON.stringify(novosLikes)
          )

          video.likes -= 1

        } else {

          likedVideos.push(video.id)

          localStorage.setItem(
            "likedVideos",
            JSON.stringify(likedVideos)
          )

          video.likes += 1

        }

        setVideos([...videos])

      }}
      className="text-center"
    >

      <div className="text-4xl">

        {JSON.parse(
          localStorage.getItem("likedVideos")
          || "[]"
        ).includes(video.id)
          ? "❤️"
          : "🤍"}

      </div>

      <p>{video.likes}</p>

    </button>

    <div className="text-center">

      <div className="text-3xl">
        👁️
      </div>

      <p>{video.views || 0}</p>

    </div>

  </div>
<div className="absolute left-4 bottom-10 text-white max-w-[70%]">

  <h2 className="font-bold text-lg drop-shadow-[0_0_6px_rgba(0,0,0,1)]">
    @{video.usuario || "usuario"}
  </h2>

  <p className="text-sm mt-2 break-words drop-shadow-[0_2px_4px_rgba(0,0,0,1)]">
    {video.descricao || ""}
  </p>

</div>
</div>

        </section>

      ))}

    </main>

  )

}