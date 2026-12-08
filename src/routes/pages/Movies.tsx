import { Link } from 'react-router'
import { useMovieStore, useMovies } from '@/hooks/movie'
import { useState } from 'react'
import Loader from '@/components/Loader'

export default function Movies() {
  // const navigation = useNavigation()
  const searchText = useMovieStore(s => s.searchText)
  const setSearchText = useMovieStore(s => s.setSearchText)
  const [inputText, setInputText] = useState(searchText)

  const { data: movies = [], isFetching } = useMovies()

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
      {/* {navigation.state === 'loading' && (
        <div>로더 함수가 처리되고 있습니다...</div>
      )}
      <Outlet /> */}
      {isFetching && (
        <Loader
          className="fixed"
          size={100}
        />
      )}
    </>
  )
}
