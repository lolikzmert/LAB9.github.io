// Данные о фильмах
const movies = [
  {
    id: 1,
    title: "Гладиатор 2",
    genre: "Исторический экшн",
    director: "Ридли Скотт",
    cast: "Пол Мескал, Педро Паскаль, Дензел Вашингтон",
    duration: "148 минут",
    ageRating: "16+",
    poster: "public/gladiator-movie-poster.jpg",
    description:
      "Спустя годы после смерти Максимуса, его наследие живёт в сердцах тех, кто помнит его подвиги. Новый герой восстаёт из пепла, чтобы бросить вызов коррумпированной империи и отомстить за павших. В мире предательства и власти он должен найти силы стать легендой, подобно своему предшественнику.",
    trailerUrl: "https://www.youtube.com/embed/lbh_JzvHvoI",
  },
  {
    id: 2,
    title: "Дюна: Часть вторая",
    genre: "Научная фантастика",
    director: "Дени Вильнёв",
    cast: "Тимоти Шаламе, Зендея, Остин Батлер",
    duration: "166 минут",
    ageRating: "12+",
    poster: "public/dune-movie-poster-desert.jpg",
    description:
      "Пол Атрейдес объединяется с Чани и фременами, чтобы отомстить заговорщикам, уничтожившим его семью. Столкнувшись с выбором между любовью всей своей жизни и судьбой известной вселенной, он должен предотвратить ужасное будущее, которое может предвидеть только он.",
    trailerUrl: "https://www.youtube.com/embed/Way9Dexny3w",
  },
  {
    id: 3,
    title: "Холодное сердце 2",
    genre: "Мультфильм, приключения",
    director: "Крис Бак, Дженнифер Ли",
    cast: "Кристен Белл, Идина Мензел, Джош Гад",
    duration: "103 минуты",
    ageRating: "6+",
    poster: "public/frozen-movie-poster.png",
    description:
      "Эльза, Анна, Кристофф и Олаф отправляются в далёкое путешествие в зачарованные леса и тёмные моря за пределами Эренделла, чтобы найти происхождение магических сил Эльзы и спасти своё королевство. В этом эпическом приключении они узнают древние тайны своей семьи.",
    trailerUrl: "https://www.youtube.com/embed/Zi4LMpSDccc",
  },
]

let currentMovieIndex = 0
let trailerPlaying = false

// Инициализация при загрузке страницы
document.addEventListener("DOMContentLoaded", () => {
  // Случайный выбор фильма при загрузке
  currentMovieIndex = Math.floor(Math.random() * movies.length)
  displayMovie(currentMovieIndex)

  // Обработчик для кнопки покупки билета
  document.getElementById("buy-ticket-btn").addEventListener("click", () => {
    alert("Функция покупки билетов скоро будет доступна!")
  })

  // Обработчик для кнопки воспроизведения трейлера
  document.getElementById("play-trailer-btn").addEventListener("click", () => {
    playTrailer()
  })
})

// Функция отображения фильма
function displayMovie(index) {
  const movie = movies[index]

  document.getElementById("movie-poster").src = movie.poster
  document.getElementById("movie-poster").alt = movie.title
  document.getElementById("age-rating").textContent = movie.ageRating
  document.getElementById("movie-title").textContent = movie.title
  document.getElementById("movie-genre").textContent = movie.genre
  document.getElementById("movie-director").textContent = movie.director
  document.getElementById("movie-cast").textContent = movie.cast
  document.getElementById("movie-duration").textContent = movie.duration
  document.getElementById("movie-description").textContent = movie.description

  // Сброс трейлера
  const iframe = document.getElementById("trailer-iframe")
  iframe.src = movie.trailerUrl

  const playBtn = document.getElementById("play-trailer-btn")
  playBtn.classList.remove("hidden")
  trailerPlaying = false
}

// Функция воспроизведения трейлера
function playTrailer() {
  const movie = movies[currentMovieIndex]
  const iframe = document.getElementById("trailer-iframe")
  const playBtn = document.getElementById("play-trailer-btn")

  // Добавляем autoplay к URL
  iframe.src = movie.trailerUrl + "?autoplay=1"
  playBtn.classList.add("hidden")
  trailerPlaying = true
}

// Функция смены фильма (для демонстрации)
function changeMovie(index) {
  currentMovieIndex = index
  displayMovie(index)
}
