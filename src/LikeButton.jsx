import { useState } from 'react'

function LikeButton() {
  const [likes, setLikes] = useState(0)

  return (
    <section>
      <button onClick={() => setLikes(likes + 1)}>אהבתי: {likes}</button>
    </section>
  )
}

export default LikeButton
