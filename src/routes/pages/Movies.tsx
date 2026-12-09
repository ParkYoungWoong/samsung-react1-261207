import { Link } from 'react-router'
import { useMovieStore, useInfiniteMovies } from '@/hooks/movie'
import { useState } from 'react'
import Loader from '@/components/Loader'

export default function Movies() {
  const searchText = useMovieStore(s => s.searchText)
  const setSearchText = useMovieStore(s => s.setSearchText)
  const [inputText, setInputText] = useState(searchText)

  const {
    data: movies,
    isFetching,
    fetchNextPage,
    hasNextPage
  } = useInfiniteMovies()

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
        {/* {data?.pages.map((page, index) => {
          return page.Response === 'True' ? (
            <Fragment key={index}>
              {page.Search &&
                page.Search.map(movie => (
                  <li key={movie.imdbID}>
                    <Link to={`/movies/${movie.imdbID}`}>
                      {movie.Title}({movie.Year})
                    </Link>
                  </li>
                ))}
            </Fragment>
          ) : null
        })} */}
        {movies?.map(movie => (
          <li key={movie.imdbID}>
            <Link to={`/movies/${movie.imdbID}`}>
              {movie.Title}({movie.Year})
            </Link>
          </li>
        ))}
      </ul>
      {isFetching && (
        <Loader
          className="fixed"
          size={100}
        />
      )}
      {hasNextPage && <button onClick={() => fetchNextPage()}>더보기</button>}
    </>
  )
}
