import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'v0 App',
  description: 'Created with v0',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}





"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Play } from "lucide-react"

interface Movie {
  id: number
  title: string
  poster: string
  genre: string
  director: string
  cast: string[]
  duration: string
  ageRating: string
  description: string
  trailerUrl: string
}

// Массив данных о фильмах
const movies: Movie[] = [
  {
    id: 1,
    title: "Гладиатор II",
    poster: "/gladiator-movie-poster.jpg",
    genre: "Боевик, Драма, История",
    director: "Ридли Скотт",
    cast: ["Пол Мескал", "Педро Паскаль", "Дензел Вашингтон", "Конни Нильсен"],
    duration: "148 мин",
    ageRating: "18+",
    description:
      "Продолжение легендарного фильма о гладиаторах Древнего Рима. Спустя годы после трагических событий первого фильма, новый герой восстает, чтобы отстоять честь и свободу в жестоких боях на арене Колизея.",
    trailerUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    id: 2,
    title: "Дюна: Часть третья",
    poster: "/dune-movie-poster-desert.jpg",
    genre: "Фантастика, Приключения, Драма",
    director: "Дени Вильнёв",
    cast: ["Тимоти Шаламе", "Зендея", "Оскар Айзек", "Ребекка Фергюсон"],
    duration: "165 мин",
    ageRating: "12+",
    description:
      "Эпическое завершение трилогии о пустынной планете Арракис. Пол Атрейдес принимает свою судьбу и ведет народ фременов к финальной битве за контроль над самым ценным ресурсом во вселенной.",
    trailerUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
  {
    id: 3,
    title: "Холодное сердце 3",
    poster: "/frozen-movie-poster.png",
    genre: "Мультфильм, Приключения, Семейный",
    director: "Крис Бак, Дженнифер Ли",
    cast: ["Кристен Белл", "Идина Мензел", "Джош Гад", "Джонатан Грофф"],
    duration: "110 мин",
    ageRating: "6+",
    description:
      "Новое волшебное приключение Эльзы и Анны в заколдованном королевстве Эренделл. Сестры отправляются в опасное путешествие, чтобы раскрыть древние тайны и спасти свое королевство от новой угрозы.",
    trailerUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
  },
]

export function MovieCard() {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null)
  const [showTrailer, setShowTrailer] = useState(false)

  // При загрузке компонента выбираем случайный фильм
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * movies.length)
    setSelectedMovie(movies[randomIndex])
  }, [])

  if (!selectedMovie) {
    return (
      <div className="flex justify-center items-center h-96">
        <div className="text-white text-xl">Загрузка...</div>
      </div>
    )
  }

  return (
    <Card className="overflow-hidden bg-gray-800/50 backdrop-blur border-gray-700">
      <div className="p-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Постер фильма */}
          <div className="relative group md:w-[300px] flex-shrink-0">
            <img
              src={selectedMovie.poster || "/placeholder.svg"}
              alt={selectedMovie.title}
              className="w-full h-auto rounded-lg object-cover shadow-2xl"
            />
            <div className="absolute top-4 right-4 bg-pink-600 text-white px-3 py-1 rounded-md font-bold text-sm">
              {selectedMovie.ageRating}
            </div>
          </div>

          {/* Информация справа от постера */}
          <div className="flex flex-col gap-4 flex-1">
            <h2 className="text-3xl font-bold text-white">{selectedMovie.title}</h2>

            {/* Основная информация */}
            <div className="space-y-2 text-gray-300">
              <div className="flex gap-2">
                <span className="font-semibold text-gray-400 min-w-[110px]">Жанр:</span>
                <span>{selectedMovie.genre || "—"}</span>
              </div>
              <div className="flex gap-2">
                <span className="font-semibold text-gray-400 min-w-[110px]">Режиссер:</span>
                <span>{selectedMovie.director || "—"}</span>
              </div>
              <div className="flex gap-2">
                <span className="font-semibold text-gray-400 min-w-[110px]">В ролях:</span>
                <span>{selectedMovie.cast.length > 0 ? selectedMovie.cast.join(", ") : "—"}</span>
              </div>
              <div className="flex gap-2">
                <span className="font-semibold text-gray-400 min-w-[110px]">Длительность:</span>
                <span>{selectedMovie.duration || "—"}</span>
              </div>
            </div>

            {/* Кнопка покупки билета */}
            <Button
              className="w-full md:w-auto bg-pink-600 hover:bg-pink-700 text-white font-semibold px-8 py-6 text-lg rounded-lg transition-colors mt-2"
              style={{ backgroundColor: "#bd257f" }}
              onClick={() => alert("Переход к выбору мест...")}
            >
              КУПИТЬ БИЛЕТ
            </Button>
          </div>
        </div>

        {/* Описание фильма - ниже постера и информации */}
        <div className="mt-6">
          <h3 className="text-xl font-semibold text-white mb-2">О фильме</h3>
          <p className="text-gray-300 leading-relaxed">{selectedMovie.description}</p>
        </div>

        {/* Трейлер */}
        <div className="mt-4">
          <h3 className="text-xl font-semibold text-white mb-3">Трейлер</h3>
          {!showTrailer ? (
            <div
              className="relative bg-gray-900 rounded-lg overflow-hidden cursor-pointer group h-64"
              onClick={() => setShowTrailer(true)}
            >
              <img
                src={selectedMovie.poster || "/placeholder.svg"}
                alt="Превью трейлера"
                className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-pink-600 rounded-full p-4 group-hover:bg-pink-700 transition-colors">
                  <Play className="w-12 h-12 text-white" fill="white" />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 text-white text-lg font-semibold">Смотреть трейлер</div>
            </div>
          ) : (
            <div className="relative rounded-lg overflow-hidden h-64 md:h-80">
              <iframe
                width="100%"
                height="100%"
                src={`${selectedMovie.trailerUrl}?autoplay=1`}
                title="Трейлер фильма"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          )}
        </div>
      </div>

      {/* Кнопки переключения фильмов для демонстрации */}
      <div className="px-6 pb-6">
        <div className="flex gap-2 flex-wrap">
          {movies.map((movie) => (
            <Button
              key={movie.id}
              variant={selectedMovie.id === movie.id ? "default" : "outline"}
              onClick={() => {
                setSelectedMovie(movie)
                setShowTrailer(false)
              }}
              className={
                selectedMovie.id === movie.id
                  ? "bg-pink-600 hover:bg-pink-700 text-white"
                  : "border-gray-600 text-gray-300 hover:bg-gray-700"
              }
            >
              {movie.title}
            </Button>
          ))}
        </div>
      </div>
    </Card>
  )
}
