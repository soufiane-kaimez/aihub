import { useState, useEffect, useMemo } from 'react';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useNavigate } from 'react-router-dom';
import ArticleCard from '../components/ArticleCard';

export default function FeedPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTopic, setActiveTopic] = useState('All');
  const [sortBy, setSortBy] = useState('newest');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const q = query(collection(db, 'articles'), orderBy('created_at', 'desc'));
        const snapshot = await getDocs(q);
        const articlesData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setArticles(articlesData);
      } catch (err) {
        console.error('Error fetching articles:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, []);

  const topics = useMemo(() => {
    const t = [...new Set(articles.map((a) => a.topic).filter(Boolean))];
    return ['All', ...t.sort()];
  }, [articles]);

  const sortedArticles = useMemo(() => {
    let result = [...articles];

    if (activeTopic !== 'All') {
      result = result.filter((a) => a.topic === activeTopic);
    }

    switch (sortBy) {
      case 'oldest':
        result.sort((a, b) => {
          const aDate = a.created_at?.toDate ? a.created_at.toDate() : new Date(a.created_at);
          const bDate = b.created_at?.toDate ? b.created_at.toDate() : new Date(b.created_at);
          return aDate - bDate;
        });
        break;
      case 'popular':
        result.sort((a, b) => (b.likes || 0) - (a.likes || 0));
        break;
      case 'newest':
      default:
        result.sort((a, b) => {
          const aDate = a.created_at?.toDate ? a.created_at.toDate() : new Date(a.created_at);
          const bDate = b.created_at?.toDate ? b.created_at.toDate() : new Date(b.created_at);
          return bDate - aDate;
        });
        break;
    }

    return result;
  }, [articles, activeTopic, sortBy]);

  const heroArticle = sortedArticles[0];
  const restArticles = sortedArticles.slice(1);

  const formatDate = (timestamp) => {
    if (!timestamp) return '';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="page">
        <div className="container">
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <span>Loading articles...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container">
        <section className="hero-section fade-in" style={{ paddingBottom: '24px' }}>
          <h1 className="hero-title">
            <span className="accent">Articles</span> &amp; Insights
          </h1>
          <p className="hero-subtitle">
            In-depth analysis, tutorials, and news from the world of AI
          </p>
        </section>

        {/* Hero Article */}
        {heroArticle && (
          <div
            className="feed-hero fade-in"
            onClick={() => navigate(`/articles/${heroArticle.slug}`)}
          >
            {heroArticle.cover_image_url && (
              <img
                className="feed-hero-image"
                src={heroArticle.cover_image_url}
                alt={heroArticle.title}
              />
            )}
            <div className="feed-hero-overlay">
              <div className="feed-hero-topic">{heroArticle.topic}</div>
              <h2 className="feed-hero-title">{heroArticle.title}</h2>
              <p className="feed-hero-preview">{heroArticle.preview}</p>
              <div className="feed-hero-meta">
                {formatDate(heroArticle.created_at)} &middot; ♥ {heroArticle.likes || 0}
              </div>
            </div>
          </div>
        )}

        {/* Controls */}
        <div className="feed-controls">
          <div className="pills-row" style={{ marginBottom: 0, flex: 1 }}>
            {topics.map((topic) => (
              <button
                key={topic}
                className={`pill ${activeTopic === topic ? 'active' : ''}`}
                onClick={() => setActiveTopic(topic)}
              >
                {topic}
              </button>
            ))}
          </div>
          <div className="feed-sort">
            <select
              id="sort-articles"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>
        </div>

        {/* Article List */}
        {restArticles.length > 0 ? (
          <div className="article-list">
            {restArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : sortedArticles.length === 0 ? (
          <div className="empty-state">
            <div className="icon">📰</div>
            <p>No articles found.</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
