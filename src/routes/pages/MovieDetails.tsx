// http://localhost:5173/movies/tt0372784
import { useParams } from 'react-router'
import { useState, useEffect } from 'react'

export interface Movie {
  imdbID: string
  Title: string
  Poster: string
}

export default function MovieDetails() {
  const { movieId } = useParams()
  const [movie, setMovie] = useState<Movie | null>(null)

  useEffect(() => {
    async function fetchMovie() {
      const res = await fetch(
        `https://omdbapi.com/?apikey=9d38c929&i=${movieId}`
      )
      const movie = await res.json()
      setMovie(movie)
    }
    fetchMovie()
  }, [movieId])

  return (
    <>
      {movie && (
        <>
          <h1>{movie.Title}</h1>
          <img
            src={movie.Poster}
            alt={movie.Title}
          />
        </>
      )}
    </>
  )
}
