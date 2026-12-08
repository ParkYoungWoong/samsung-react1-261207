import { Link, Outlet, useNavigation } from 'react-router'
import { useMovieStore } from '@/stores/movie'
import type { Movie } from '@/stores/movie'
import { useQuery } from '@tanstack/react-query'
import { useState } from 'react'

export default function Movies() {
  const navigation = useNavigation()
  const searchText = useMovieStore(s => s.searchText)
  // const movies = useMovieStore(s => s.movies)
  const setSearchText = useMovieStore(s => s.setSearchText)
  const fetchMovies = useMovieStore(s => s.fetchMovies)
  const [inputText, setInputText] = useState(searchText)

  const { data: movies = [] } = useQuery<Movie[]>({
    queryKey: ['movies', searchText],
    queryFn: async () => {
      // await new Promise(resolve => setTimeout(resolve, 2000))
      return fetchMovies()
    },
    staleTime: 1000 * 60 * 60,
    enabled: Boolean(searchText),
    placeholderData: prev => prev
  })

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setSearchText(inputText)
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          value={inputText}
          onChange={e => setInputText(e.target.value)}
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
      {navigation.state === 'loading' && (
        <div>로더 함수가 처리되고 있습니다...</div>
      )}
      <Outlet />
    </>
  )
}
