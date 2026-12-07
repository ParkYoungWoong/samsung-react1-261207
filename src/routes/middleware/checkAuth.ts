import { redirect } from 'react-router'
import type { MiddlewareFunction } from 'react-router'

export const checkAuth: MiddlewareFunction = async function ({ url }) {
  const accessToken = localStorage.getItem('accessToken')
  if (!accessToken) {
    const redirectTo = url.pathname + url.search // '/movies'
    throw redirect(`/signin?redirectTo=${encodeURIComponent(redirectTo)}`)
  }
}
