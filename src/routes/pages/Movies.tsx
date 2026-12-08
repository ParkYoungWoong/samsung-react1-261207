import { Link, Outlet, useNavigation } from 'react-router'
import { useMovieStore } from '@/stores/movie'

export default function Movies() {
  const navigation = useNavigation()
  const searchText = useMovieStore(state => state.searchText)
  const movies = useMovieStore(state => state.movies)
  const fetchMovies = useMovieStore(state => state.fetchMovies)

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
      {navigation.state === 'loading' && (
        <div>로더 함수가 처리되고 있습니다...</div>
      )}
      <Outlet />
    </>
  )
}
