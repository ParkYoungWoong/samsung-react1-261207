import { useNavigate, useSearchParams } from 'react-router'

export default function SignIn() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  function signIn(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const id = formData.get('id') as string
    const pw = formData.get('pw') as string
    if (id && pw) {
      // 로그인 성공!
      localStorage.setItem('accessToken', 'abcd1234')
      const redirectTo = searchParams.get('redirectTo')
      navigate(redirectTo || '/')
    }
  }

  return (
    <>
      <h1>Sign In!</h1>
      <form onSubmit={signIn}>
        <input
          name="id"
          placeholder="아이디"
        />
        <input
          name="pw"
          type="password"
          placeholder="비밀번호"
        />
        <button type="submit">로그인</button>
      </form>
    </>
  )
}
