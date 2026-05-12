import { useEffect, useState } from 'react'
import type { Article, ArticlesApiResponse } from '../interfaces/article'

import MyNavbar from '../components/MyNavbar'
import ArticleCard from '../components/ArticleCard'
import MyFooter from '../components/MyFooter'

function Home() {
  const [articles, setArticles] = useState<Article[]>([])
  const [isLoading, setIsLoading] = useState<boolean>(true)
  const [error, setError] = useState<string>('')
  const [search, setSearch] = useState<string>('')

  useEffect(() => {
    fetch('https://api.spaceflightnewsapi.net/v4/articles')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Errore nel recupero articoli')
        }

        return response.json()
      })
      .then((data: ArticlesApiResponse) => {
        setArticles(data.results)
      })
      .catch((err: Error) => {
        setError(err.message)
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [])

  return (
    <main className="min-vh-100">
      <MyNavbar />

      <section className="py-5">
        <div className="container py-5 text-center">
          <span className="badge rounded-pill bg-primary mb-3 px-3 py-2">
            SPACE NEWS
          </span>

          <h1 className="display-2 fw-bold mb-3 text-white">
            Explore The Universe
          </h1>

          <p className="lead col-12 col-md-8 col-lg-6 mx-auto text-light">
            Le ultime notizie su missioni spaziali, razzi, NASA, SpaceX e
            scoperte astronomiche.
          </p>
        </div>
      </section>

      <section className="container pb-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <span className="text-uppercase small text-light opacity-75">
              Latest updates
            </span>

            <h2 className="fw-bold text-white">
              Latest Articles
            </h2>
          </div>

          <span className="badge rounded-pill bg-light text-dark px-3 py-2">
            {articles.length} articoli
          </span>
        </div>

        {isLoading && (
          <div className="text-center py-5">
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">
                Caricamento...
              </span>
            </div>
          </div>
        )}

        {error && (
          <div className="alert alert-danger">
            {error}
          </div>
        )}

        <div className="glass-panel rounded-5 p-3 p-md-4 mb-5">
          <input 
          type="text" 
          className="form-control form-control-lg rounded-pill border-0 shadow-none" 
          placeholder="Cerca un articolo..."
          value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        <div className="row g-4">
  {articles.filter((article) =>
    article.title.toLowerCase().includes(search.toLowerCase())
  ).length === 0 && (
    <div className="text-center py-5">
      <h3 className="text-light">
        Nessun articolo trovato!
      </h3>
    </div>
  )}

  {articles
    .filter((article) =>
      article.title.toLowerCase().includes(search.toLowerCase())
    )
    .map((article) => (
      <div className="col-12 col-md-6 col-lg-4" key={article.id}>
        <ArticleCard article={article} />
      </div>
    ))}
</div>
        
      </section>
      <MyFooter />
    </main>
  )
}

export default Home