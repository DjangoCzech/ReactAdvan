import { useFetch } from '../hooks/useFetch.jsx'

const POSTS_URL = 'https://jsonplaceholder.typicode.com/posts?_limit=5'

export function ApiPage() {
  const { data: posts, loading, error } = useFetch(POSTS_URL)

  return (
    <section>
      <h2>Custom hook + externi API</h2>
      <p className="note">
        Logika fetch je schovana v custom hooku useFetch a komponenta resi jen UI.
      </p>

      <div className="card">
        {loading && <p>Nacitam prispevky...</p>}
        {error && <p>Chyba: {error}</p>}

        {!loading && !error && (
          <ol className="list">
            {posts.map((post) => (
              <li key={post.id}>
                <strong>{post.title}</strong>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  )
}
