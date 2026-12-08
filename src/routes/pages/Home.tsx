import { useQuery } from '@tanstack/react-query'

// interface ResponseData {
//   message: string
//   time: Date
// }

export default function Home() {
  // const 반환값 = useQuery<데이터타입>(옵션)
  const { data } = useQuery<number>({
    queryKey: ['number', 123, {}],
    queryFn: async () => {
      await new Promise(resolve => setTimeout(resolve, 2000))
      return 123
      // const res = await fetch('https://api.heropy.dev/v0/delay?t=5000')
      // return res.json()
    },
    staleTime: 1000 * 20,
    enabled: false,
    initialData: 999,
    notifyOnChangeProps: ['data']
  })
  return (
    <>
      <h1>Home!</h1>
      <p>Data: {JSON.stringify(data)}</p>
    </>
  )
}
