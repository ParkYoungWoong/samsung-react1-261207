import { useCountStore } from '@/stores/count'

export default function About() {
  const count = useCountStore(s => s.count)
  const double = useCountStore(s => s.double)
  const increase = useCountStore(s => s.increase)
  const decrease = useCountStore(s => s.decrease)

  return (
    <>
      <h1>About!</h1>
      <p>Count: {count}</p>
      <p>Double: {double}</p>
      <button onClick={increase}>Increase</button>
      <button onClick={decrease}>Decrease</button>
    </>
  )
}
