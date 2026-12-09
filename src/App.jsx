import { useEffect, useState } from 'react'
import './style.css'

const postsUrl = 'https://jsonplaceholder.typicode.com/posts'

function App() {
  const [posts, setPosts] = useState([])
  const [searchText, setSearchText] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  async function getPosts() {
    setIsLoading(true)
    setError('')

    try {
      const response = await fetch(postsUrl)
      const data = await response.json()
      setPosts(data.slice(0, 12))
    } catch (err) {
      setError('Posts could not be loaded. Check your connection and try again.')
    }

    setIsLoading(false)
  }

  useEffect(() => {
    getPosts()
  }, [])

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(searchText.toLowerCase())
  )

  return (
    <main className="page">
      <header className="page-header">
        <p className="eyebrow">A little reading corner</p>
        <h1>Post Explorer</h1>
        <p className="intro">Browse a few posts and find one by its title.</p>
      </header>

      <section className="posts-section">
        <label className="search-label" htmlFor="post-search">Search posts</label>
        <input
          id="post-search"
          className="search-input"
          type="search"
          placeholder="Type a title..."
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />

        {isLoading && <p className="message">Loading posts...</p>}

        {!isLoading && error && (
          <div className="message error-message">
            <p>{error}</p>
            <button className="retry-button" onClick={getPosts}>Try again</button>
          </div>
        )}

        {!isLoading && !error && filteredPosts.length === 0 && (
          <p className="message">No posts match that title.</p>
        )}

        {!isLoading && !error && filteredPosts.length > 0 && (
          <div className="post-grid">
            {filteredPosts.map((post) => (
              <article className="post-card" key={post.id}>
                <p className="post-number">Post {post.id}</p>
                <h2>{post.title}</h2>
                <p className="post-body">{post.body}</p>
                <p className="author">Written by user {post.userId}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}

export default App
