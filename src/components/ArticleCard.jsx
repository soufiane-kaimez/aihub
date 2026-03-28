import { useNavigate } from 'react-router-dom';

export default function ArticleCard({ article }) {
  const navigate = useNavigate();

  const formatDate = (timestamp) => {
    if (!timestamp) return '';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <div
      className="article-list-item"
      onClick={() => navigate(`/articles/${article.slug}`)}
      role="button"
      tabIndex={0}
    >
      <div className="article-list-content">
        <div className="article-list-topic">{article.topic}</div>
        <h3 className="article-list-title">{article.title}</h3>
        <p className="article-list-preview">{article.preview}</p>
        <div className="article-list-meta">
          <span>{formatDate(article.created_at)}</span>
          <span className="article-list-likes">♥ {article.likes || 0}</span>
        </div>
      </div>
      {article.cover_image_url && (
        <img
          className="article-list-thumbnail"
          src={article.cover_image_url}
          alt={article.title}
          loading="lazy"
        />
      )}
    </div>
  );
}
