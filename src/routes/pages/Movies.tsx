import { useState } from 'react'
import { Link, Outlet } from 'react-router'

export type MoviesResponse = MoviesResponseSuccess | MoviesResponseFailure
export interface MoviesResponseSuccess {
  Search: Movie[]
  totalResults: string
  Response: 'True'
}
export interface MoviesResponseFailure {
  Error: string
  Response: 'False'
}
export interface Movie {
  Title: string
  Year: string
  imdbID: string
  Type: string
  Poster: string
}

export default function Movies() {
  const [searchText, setSearchText] = useState('')
  const [movies, setMovies] = useState<Movie[]>([])

  async function fetchMovies(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const res = await fetch(
      `https://omdbapi.com/?apikey=9d38c929&s=${searchText}`
    )
    const data: MoviesResponse = await res.json()
    setMovies(data.Response === 'True' ? data.Search : [])
  }

  return (
    <>
      <form onSubmit={fetchMovies}>
        <input
          value={searchText}
          onChange={e => setSearchText(e.target.value)}
        />
        <button type="submit">검색!</button>
      </form>
      <ul>
        {movies.map(movie => (
          <li key={movie.imdbID}>
            <Link to={`/movies/${movie.imdbID}`}>
              {movie.Title}({movie.Year})
            </Link>
          </li>
        ))}
      </ul>
      <Outlet />
    </>
  )
}
