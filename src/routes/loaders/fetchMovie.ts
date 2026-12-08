import type { LoaderFunctionArgs } from 'react-router'
import type { MovieDetails } from '@/types/movie'

export async function fetchMovie({ params }: LoaderFunctionArgs) {
  // await new Promise(resolve => setTimeout(resolve, 2000))
  const res = await fetch(
    `https://omdbapi.com/?apikey=9d38c929&i=${params.movieId}`
  )
  const movie: MovieDetails = await res.json()
  return movie
}
