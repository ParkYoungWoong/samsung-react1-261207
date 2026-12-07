import type { LoaderFunctionArgs } from 'react-router'

export interface Movie {
  imdbID: string
  Title: string
  Poster: string
}

export async function fetchMovie({ params }: LoaderFunctionArgs) {
  const res = await fetch(
    `https://omdbapi.com/?apikey=9d38c929&i=${params.movieId}`
  )
  const movie: Movie = await res.json()
  return movie
}
