'use client'

import { useState } from 'react'
import axios from 'axios'
import MovieCard from './MovieCard'

export default function MovieSearchClient() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return
    setLoading(true)

    const response = await axios.get(
      `https://www.omdbapi.com/?apikey=f1def80d&s=${query}`
    )
    setResults(response.data.Search || [])
    setLoading(false)
  }

  return (
    <div className="mt-10 bg-white/80 backdrop-blur p-6 rounded-2xl border-4 border-gray-800 shadow-xl">
      <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center">🔍 Buscar Películas o Series</h2>

      <form onSubmit={handleSearch} className="flex gap-2 mb-6">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Escribe un título (ej. Marvel, Batman, Friends)"
          className="flex-grow border-2 border-gray-400 rounded-lg p-3 focus:border-blue-500 outline-none"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Buscar
        </button>
      </form>

      {loading && (
        <p className="text-center text-gray-500">Cargando resultados...</p>
      )}

      {!loading && results.length > 0 && (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {results.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              title={movie.Title}
              year={movie.Year}
              poster={movie.Poster}
              type={movie.Type}
            />
          ))}
        </div>
      )}

      {!loading && results.length === 0 && query && (
        <p className="text-center text-gray-600">No se encontraron resultados.</p>
      )}
    </div>
  )
}
