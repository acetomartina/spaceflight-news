import { Link } from 'react-router-dom'
import type { Article } from '../interfaces/article'

interface ArticleCardProps {
  article: Article
}

function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="card h-100 border-0 rounded-4 overflow-hidden glass-card text-white">
      <img
        src={article.image_url}
        className="card-img-top article-img"
        alt={article.title}
      />

      <div className="card-body d-flex flex-column p-4">
        <div className="d-flex justify-content-between align-items-center gap-3 mb-3">
          <span className="badge rounded-pill bg-primary">
            {article.news_site}
          </span>

          <small className="text-light opacity-75">
            {new Date(article.published_at).toLocaleDateString('it-IT')}
          </small>
        </div>

        <h5 className="card-title fw-bold">
          {article.title}
        </h5>

        <p className="card-text text-light opacity-75">
          {article.summary.slice(0, 130)}...
        </p>

        <Link
          to={`/articles/${article.id}`}
          className="btn btn-outline-light rounded-pill mt-auto"
        >
          Leggi dettagli
        </Link>
      </div>
    </article>
  )
}

export default ArticleCard