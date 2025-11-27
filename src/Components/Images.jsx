import { useState } from 'react'
import f1 from './Images/photo1.jpg'
import f2 from './Images/photo2.jpg'
import f3 from './Images/photo3.jpg'

export default function Images() {
  const [count, setCount] = useState(0)

  let img = null
  if (count === 0) {
    img = <img src={f1} alt='photo1' />
  } else if (count === 1) {
    img = <img src={f2} alt='photo2' />
  } else if (count === 2) {
    img = <img src={f3} alt='photo3' />
  }

  return (
    <>
      <button
        onClick={() => setCount((prev) => prev - 1)}
        disabled={count === 0}
      >
        ←
      </button>

      {img}

      <button
        onClick={() => setCount((prev) => prev + 1)}
        disabled={count === 2}
      >
        →
      </button>
    </>
  )
}
