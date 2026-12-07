import { Link } from 'react-router'

export default function NotFound() {
  return (
    <>
      <h1>찾을 수 없는 페이지입니다!</h1>
      <p>
        사이트는 잘 찾아오셨어요, 그런데 접속하신 이 페이지는 존재하지 않아요.
      </p>
      <Link to="/">메인 페이지로 이동</Link>
    </>
  )
}
