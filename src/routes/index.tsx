import { createBrowserRouter, RouterProvider } from 'react-router'
import { dynamic } from './dynamic'

import DefaultLayout from './layouts/Default'
import Home from './pages/Home'
// import About from './pages/About'
import Movies from './pages/Movies'
// import MovieDetails from './pages/MovieDetails'
import MovieDetailsWithoutModal from './pages/MovieDetailsWithoutModal'
// import NotFound from './pages/NotFound'
// import SignIn from './pages/SignIn'
import Todos from './pages/Todos'
import { fetchMovie } from './loaders/fetchMovie'
import { checkAuth } from './middleware/checkAuth'

// const Home = dynamic(() => import('./pages/Home'))
const About = dynamic(() => import('./pages/About'))
// const Movies = dynamic(() => import('./pages/Movies'))
// const MovieDetails = dynamic(() => import('./pages/MovieDetails'))
const NotFound = dynamic(() => import('./pages/NotFound'))
const SignIn = dynamic(() => import('./pages/SignIn'), {
  error: () => <div>로그인 중 에러가 발생했어요!</div>,
  loading: <div>로그인 전용 로딩...</div>
})
// const Todos = dynamic(() => import('./pages/Todos'))

const router = createBrowserRouter([
  {
    element: <DefaultLayout />,
    children: [
      {
        path: '/',
        element: <Home />
      },
      {
        path: '/about',
        element: (
          <About />
          // <ErrorBoundary fallback={<div>무슨 에러가 발생했어요.</div>}>
          //   <Suspense fallback={<div>로딩...</div>}>
          //     <About />
          //   </Suspense>
          // </ErrorBoundary>
        )
      },
      // {
      //   path: '/movies',
      //   middleware: [checkAuth],
      //   element: <Movies />,
      //   children: [
      //     {
      //       path: '/movies/:movieId', // '/movies/tt1234567'
      //       loader: fetchMovie,
      //       element: <MovieDetails />
      //     }
      //   ]
      // },
      {
        path: '/movies',
        middleware: [checkAuth],
        element: <Movies />
      },
      {
        path: '/movies/:movieId', // '/movies/tt1234567'
        loader: fetchMovie,
        element: <MovieDetailsWithoutModal />
      },
      {
        path: '/signin',
        element: <SignIn />
      },
      {
        path: '/todos',
        element: <Todos />
      }
    ]
  },
  {
    path: '*',
    element: <NotFound />
  }
])

export default function Router() {
  return <RouterProvider router={router} />
}

// https://heropy.dev/abc => 서버 세팅 O
// https://heropy.dev/#/abc => 서버 세팅 X
