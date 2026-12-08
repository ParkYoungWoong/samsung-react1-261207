import { create } from 'zustand'
import {
  combine
  // subscribeWithSelector,
  // persist,
  // devtools
} from 'zustand/middleware'

export const useCountStore = create(
  combine(
    {
      count: 0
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
