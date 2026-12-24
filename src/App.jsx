// כאן מוסיפים import
import Header from "./Header"
import MemberList from "./MembersList"
import LikeButton from "./LikeButton"

function App() {
  return (
    <main dir="rtl">
      {/* כאן מוסיפים קומפוננטות */}
      <Header />
      <MemberList />
      <LikeButton />
    </main>
  )
}

export default App
