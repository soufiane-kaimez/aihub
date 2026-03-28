import { useState, useEffect, useMemo } from 'react';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '../lib/firebase';
import ToolCard from '../components/ToolCard';

export default function ToolsPage() {
  const [tools, setTools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    const fetchTools = async () => {
      try {
        const q = query(collection(db, 'tools'), orderBy('name'));
        const snapshot = await getDocs(q);
        const toolsData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setTools(toolsData);
      } catch (err) {
        console.error('Error fetching tools:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTools();
  }, []);

  const categories = useMemo(() => {
    const cats = [...new Set(tools.map((t) => t.category).filter(Boolean))];
    return ['All', ...cats.sort()];
  }, [tools]);

  const filteredTools = useMemo(() => {
    let result = tools;

    if (activeCategory !== 'All') {
      result = result.filter((t) => t.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.name?.toLowerCase().includes(q) ||
          t.description?.toLowerCase().includes(q) ||
          t.category?.toLowerCase().includes(q)
      );
    }

    return result;
  }, [tools, searchQuery, activeCategory]);

  return (
    <div className="page">
      <div className="container">
        {/* Hero */}
        <section className="hero-section fade-in">
          <h1 className="hero-title">
            Discover <span className="accent">AI Tools</span>
          </h1>
          <p className="hero-subtitle">
            Curated directory of the best artificial intelligence tools &amp; platforms
          </p>
          <div className="search-container">
            <span className="search-icon">⌕</span>
            <input
              id="tools-search"
              type="text"
              className="search-input"
              placeholder="Search tools by name, category, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              autoComplete="off"
            />
          </div>
        </section>

        {/* Category Pills */}
        <div className="pills-row">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`pill ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Tools Grid */}
        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <span>Loading tools...</span>
          </div>
        ) : filteredTools.length > 0 ? (
          <div className="tools-grid stagger-children">
            {filteredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="icon">🔍</div>
            <p>No tools found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  );
}
