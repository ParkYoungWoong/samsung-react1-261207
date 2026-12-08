import { useLoaderData } from 'react-router'

export default function MovieDetails() {
  const movie = useLoaderData()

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
