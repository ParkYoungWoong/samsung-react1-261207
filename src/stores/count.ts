import { create } from 'zustand'
import {
  combine,
  subscribeWithSelector,
  persist,
  // createJSONStorage
  devtools
} from 'zustand/middleware'

// export interface StateStorage {
//   getItem: (name: string) => string | null | Promise<string | null>
//   setItem: (name: string, value: string) => unknown | Promise<unknown>
//   removeItem: (name: string) => unknown | Promise<unknown>
// }
// const customStorage: StateStorage = {
//   getItem: (name: string) => name,
//   setItem: (name: string) => name,
//   removeItem: (name: string) => name
// }

export const useCountStore = create(
  devtools(
    persist(
      subscribeWithSelector(
        combine(
          {
            count: 0,
            double: 0
          },
          (set, get) => ({
            increase() {
              const { count } = get()
              set({ count: count + 1 })
            },
            decrease() {
              set(({ count }) => ({
                count: count - 1
              }))
            }
          })
        )
      ),
      {
        name: 'count store',
        // storage: createJSONStorage(() => customStorage),
        version: 1
      }
    )
  )
)

// useMemo와 비슷한 개념!
useCountStore.subscribe(
  state => state.count,
  count => {
    // const { count } = useCountStore.getState()
    useCountStore.setState({
      double: count * 2
    })
  }
)

// export const useCountStore = create(
//   미들웨어1(
//     미들웨어2(
//       미들웨어3(
//         미들웨어4(콜백)
//       )
//     )
//   )
// )
