import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { collection, query, where, getDocs, doc, updateDoc, increment } from 'firebase/firestore';
import { db } from '../lib/firebase';

export default function ArticlePage() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [liking, setLiking] = useState(false);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const q = query(collection(db, 'articles'), where('slug', '==', slug));
        const snapshot = await getDocs(q);
        if (!snapshot.empty) {
          const docData = snapshot.docs[0];
          const data = { id: docData.id, ...docData.data() };
          setArticle(data);
          setLikes(data.likes || 0);
        }
      } catch (err) {
        console.error('Error fetching article:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchArticle();
  }, [slug]);

  const handleLike = async () => {
    if (liking || !article) return;
    setLiking(true);
    try {
      const articleRef = doc(db, 'articles', article.id);
      await updateDoc(articleRef, {
        likes: increment(1),
      });
      setLikes((prev) => prev + 1);
      setLiked(true);
    } catch (err) {
      console.error('Error updating likes:', err);
    } finally {
      setLiking(false);
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return '';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="page">
        <div className="container">
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <span>Loading article...</span>
          </div>
        </div>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="page">
        <div className="container">
          <div className="empty-state">
            <div className="icon">📄</div>
            <p>Article not found.</p>
            <Link to="/articles" className="back-link" style={{ marginTop: '16px' }}>
              ← Back to articles
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container">
        <div className="article-reader slide-up">
          <Link to="/articles" className="back-link">
            ← Back to articles
          </Link>

          {article.cover_image_url && (
            <img
              className="article-reader-cover"
              src={article.cover_image_url}
              alt={article.title}
            />
          )}

          <div className="article-reader-topic">{article.topic}</div>
          <h1 className="article-reader-title">{article.title}</h1>
          <div className="article-reader-meta">
            {formatDate(article.created_at)}
          </div>

          <div
            className="article-reader-body"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          <div className="heart-section">
            <button
              className={`heart-button ${liked ? 'liked' : ''}`}
              onClick={handleLike}
              disabled={liking}
              aria-label="Like this article"
            >
              <span className="heart-icon">{liked ? '❤️' : '🤍'}</span>
              <span className="heart-count">{likes}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
