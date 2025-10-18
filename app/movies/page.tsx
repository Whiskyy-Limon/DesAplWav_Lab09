import axios from 'axios'
import MovieCard from './MovieCard'
import MovieSearchClient from './MovieSearchClient'

interface Movie {
  Title: string
  Year: string
  Poster: string
  Type: string
  imdbID: string
}

async function getPopularMovies() {
  const response = await axios.get(
    'https://www.omdbapi.com/?apikey=f1def80d&s=avengers'
  )
  return response.data.Search as Movie[]
}

export default async function MoviesPage() {
  const movies = await getPopularMovies()

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-indigo-600 to-blue-700 p-8 text-white">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-10 drop-shadow-lg">
          🎬 Galería de Películas y Series
        </h1>

        {/* SSR Section */}
        <section>
          <h2 className="text-3xl font-semibold mb-6 text-yellow-300 text-center">
            🌟 Populares (SSR)
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {movies.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                title={movie.Title}
                year={movie.Year}
                poster={movie.Poster}
                type={movie.Type}
              />
            ))}
          </div>
        </section>

        {/* CSR Section */}
        <MovieSearchClient />

        {/* Footer */}
        <p className="text-center text-sm mt-10 text-gray-200">
          Datos obtenidos desde la API de OMDb. © 2025
        </p>
      </div>
    </div>
  )
}
