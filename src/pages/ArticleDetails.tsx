import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import MyNavbar from '../components/MyNavbar'
import type { Article } from '../interfaces/article'
import MyFooter from '../components/MyFooter'

function ArticleDetails() {
  const { id } = useParams<{ id: string }>()

  const [article, setArticle] = useState<Article | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')

  useEffect(() => {
    fetch(`https://api.spaceflightnewsapi.net/v4/articles/${id}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Articolo non trovato')
        }

        return response.json()
      })
      .then((data: Article) => {
        setArticle(data)
      })
      .catch((err: Error) => {
        setError(err.message)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [id])

  return (
    <main className="min-vh-100 text-white">
      <MyNavbar />

      <section className="container py-5">
        <Link to="/" className="btn btn-outline-light rounded-pill mb-4">
          ← Torna agli articoli
        </Link>

        {isLoading && (
          <div className="text-center py-5">
            <div className="spinner-border text-light" role="status">
              <span className="visually-hidden">Caricamento...</span>
            </div>
          </div>
        )}

        {error && <div className="alert alert-danger">{error}</div>}

        {article && (
          <article className="glass-panel rounded-5 overflow-hidden">
            <img
              src={article.image_url}
              alt={article.title}
              className="img-fluid w-100 detail-img"
            />

            <div className="p-4 p-md-5">
              <div className="d-flex flex-wrap gap-3 align-items-center mb-4">
                <span className="badge rounded-pill bg-primary px-3 py-2">
                  {article.news_site}
                </span>

                {article.featured && (
                  <span className="badge rounded-pill bg-warning text-dark px-3 py-2">
                    Featured
                  </span>
                )}

                <span className="text-light opacity-75">
                  Pubblicato:{' '}
                  {new Date(article.published_at).toLocaleDateString('it-IT')}
                </span>
              </div>

              <h1 className="display-5 fw-bold mb-4">{article.title}</h1>

              <p className="lead text-light opacity-75 mb-4">
                {article.summary}
              </p>

              <p className="text-light opacity-75">
                Ultimo aggiornamento:{' '}
                {new Date(article.updated_at).toLocaleDateString('it-IT')}
              </p>

              <a
                href={article.url}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary rounded-pill px-4 mt-3"
              >
                Leggi articolo originale
              </a>

              {article.launches.length > 0 && (
                <section className="mt-5">
                  <h3 className="fw-bold">Lanci collegati</h3>

                  <ul className="list-group list-group-flush mt-3">
                    {article.launches.map((launch) => (
                      <li
                        className="list-group-item bg-transparent text-light border-secondary"
                        key={launch.launch_id}
                      >
                        {launch.provider} — {launch.launch_id}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {article.events.length > 0 && (
                <section className="mt-5">
                  <h3 className="fw-bold">Eventi collegati</h3>

                  <ul className="list-group list-group-flush mt-3">
                    {article.events.map((event) => (
                      <li
                        className="list-group-item bg-transparent text-light border-secondary"
                        key={event.event_id}
                      >
                        {event.provider} — {event.event_id}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </article>
        )}
      </section>
      <MyFooter />
    </main>
  )
}

export default ArticleDetails