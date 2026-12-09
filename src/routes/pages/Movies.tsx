import { Link } from 'react-router'
import { useMovieStore, useInfiniteMovies } from '@/hooks/movie'
import { useState, useEffect } from 'react'
import Loader from '@/components/Loader'
import { useInView } from 'react-intersection-observer'

export default function Movies() {
  const searchText = useMovieStore(s => s.searchText)
  const setSearchText = useMovieStore(s => s.setSearchText)
  const [inputText, setInputText] = useState(searchText)
  // const observerRef = useRef<HTMLButtonElement | null>(null)
  const { ref, inView } = useInView({
    rootMargin: '400px'
  })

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

  useEffect(() => {
    if (inView) fetchNextPage()
  }, [inView, fetchNextPage])

  // useEffect(() => {
  //   const io = new IntersectionObserver(entries => {
  //     if (entries[0].isIntersecting) {
  //       fetchNextPage()
  //     }
  //   }, {
  //      rootMargin: '400px'
  //   })
  //   if (observerRef.current) {
  //     io.observe(observerRef.current)
  //   }
  //   return () => {
  //     io.disconnect()
  //   }
  // }, [fetchNextPage])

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
      {/* {isFetching && (
        <Loader
          className="fixed"
          size={100}
        />
      )} */}
      {isFetching && (
        <div className="h-10 relative">
          <Loader />
        </div>
      )}
      <div
        ref={ref}
        // style={{ display: hasNextPage || !isFetching ? 'block' : 'none' }}
        style={{
          display: isFetching || !hasNextPage ? 'none' : 'block',
          height: '20px'
        }}></div>
    </>
  )
}
