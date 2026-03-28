import { useState, useEffect } from 'react';
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  orderBy,
  query,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../lib/firebase';

const ADMIN_PASSWORD = import.meta.env.VITE_ADMIN_PASSWORD || 'admin123';

function ToolForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(
    initial || { name: '', description: '', category: '', icon_url: '', website_url: '' }
  );

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>{initial ? 'Edit Tool' : 'Add New Tool'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input name="name" value={form.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Category</label>
            <input
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="e.g. Image Generation, Coding, Audio"
              required
            />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Icon URL</label>
            <input name="icon_url" value={form.icon_url} onChange={handleChange} placeholder="https://..." />
          </div>
          <div className="form-group">
            <label>Website URL</label>
            <input name="website_url" value={form.website_url} onChange={handleChange} required />
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-outline" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-accent">
              {initial ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function ArticleForm({ initial, onSave, onCancel }) {
  const [form, setForm] = useState(
    initial || {
      title: '',
      slug: '',
      topic: '',
      preview: '',
      cover_image_url: '',
      content: '',
    }
  );
  const [showPreview, setShowPreview] = useState(false);

  const handleChange = (e) => {
    const updated = { ...form, [e.target.name]: e.target.value };
    if (e.target.name === 'title' && !initial) {
      updated.slug = e.target.value
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '');
    }
    setForm(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>{initial ? 'Edit Article' : 'New Article'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input name="title" value={form.title} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Slug</label>
            <input name="slug" value={form.slug} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Topic</label>
            <input
              name="topic"
              value={form.topic}
              onChange={handleChange}
              placeholder="e.g. AI News, Tutorials, Ethics"
              required
            />
          </div>
          <div className="form-group">
            <label>Preview Text</label>
            <textarea
              name="preview"
              value={form.preview}
              onChange={handleChange}
              rows="2"
              required
              style={{ minHeight: '60px' }}
            />
          </div>
          <div className="form-group">
            <label>Cover Image URL</label>
            <input name="cover_image_url" value={form.cover_image_url} onChange={handleChange} placeholder="https://..." />
          </div>
          <div className="form-group">
            <label>
              Content (HTML)
              <button
                type="button"
                onClick={() => setShowPreview(!showPreview)}
                className="btn btn-outline btn-sm"
                style={{ marginLeft: '12px' }}
              >
                {showPreview ? 'Hide Preview' : 'Show Preview'}
              </button>
            </label>
            <textarea
              name="content"
              value={form.content}
              onChange={handleChange}
              rows="10"
              required
              style={{ minHeight: '200px' }}
            />
            {showPreview && (
              <div
                className="content-preview"
                dangerouslySetInnerHTML={{ __html: form.content }}
              />
            )}
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-outline" onClick={onCancel}>
              Cancel
            </button>
            <button type="submit" className="btn btn-accent">
              {initial ? 'Update' : 'Publish'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function AdminPage() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('tools');

  // Tools state
  const [tools, setTools] = useState([]);
  const [toolsLoading, setToolsLoading] = useState(false);
  const [editingTool, setEditingTool] = useState(null); // null = closed, {} = new, {...} = edit
  const [showToolForm, setShowToolForm] = useState(false);

  // Articles state
  const [articles, setArticles] = useState([]);
  const [articlesLoading, setArticlesLoading] = useState(false);
  const [editingArticle, setEditingArticle] = useState(null);
  const [showArticleForm, setShowArticleForm] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthenticated(true);
      setError('');
    } else {
      setError('Incorrect password.');
    }
  };

  // Fetch tools
  const fetchTools = async () => {
    setToolsLoading(true);
    try {
      const q = query(collection(db, 'tools'), orderBy('name'));
      const snapshot = await getDocs(q);
      setTools(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
    } catch (err) {
      console.error('Error fetching tools:', err);
    } finally {
      setToolsLoading(false);
    }
  };

  // Fetch articles
  const fetchArticles = async () => {
    setArticlesLoading(true);
    try {
      const q = query(collection(db, 'articles'), orderBy('created_at', 'desc'));
      const snapshot = await getDocs(q);
      setArticles(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
    } catch (err) {
      console.error('Error fetching articles:', err);
    } finally {
      setArticlesLoading(false);
    }
  };

  useEffect(() => {
    if (authenticated) {
      fetchTools();
      fetchArticles();
    }
  }, [authenticated]);

  // Tool CRUD
  const handleSaveTool = async (data) => {
    try {
      if (editingTool?.id) {
        await updateDoc(doc(db, 'tools', editingTool.id), data);
      } else {
        await addDoc(collection(db, 'tools'), {
          ...data,
          created_at: serverTimestamp(),
        });
      }
      setShowToolForm(false);
      setEditingTool(null);
      fetchTools();
    } catch (err) {
      console.error('Error saving tool:', err);
    }
  };

  const handleDeleteTool = async (id) => {
    if (!confirm('Are you sure you want to delete this tool?')) return;
    try {
      await deleteDoc(doc(db, 'tools', id));
      fetchTools();
    } catch (err) {
      console.error('Error deleting tool:', err);
    }
  };

  // Article CRUD
  const handleSaveArticle = async (data) => {
    try {
      if (editingArticle?.id) {
        await updateDoc(doc(db, 'articles', editingArticle.id), data);
      } else {
        await addDoc(collection(db, 'articles'), {
          ...data,
          likes: 0,
          created_at: serverTimestamp(),
        });
      }
      setShowArticleForm(false);
      setEditingArticle(null);
      fetchArticles();
    } catch (err) {
      console.error('Error saving article:', err);
    }
  };

  const handleDeleteArticle = async (id) => {
    if (!confirm('Are you sure you want to delete this article?')) return;
    try {
      await deleteDoc(doc(db, 'articles', id));
      fetchArticles();
    } catch (err) {
      console.error('Error deleting article:', err);
    }
  };

  // Password gate
  if (!authenticated) {
    return (
      <div className="page">
        <div className="container">
          <div className="admin-gate">
            <h2>🔐 Admin Access</h2>
            <form className="admin-gate-form" onSubmit={handleLogin}>
              <input
                type="password"
                placeholder="Enter admin password..."
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoFocus
              />
              <button type="submit" className="btn btn-accent">
                Enter
              </button>
            </form>
            {error && <p className="admin-gate-error">{error}</p>}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="container">
        <h1 className="hero-title" style={{ fontSize: '1.8rem', textAlign: 'left', marginBottom: '24px' }}>
          <span className="accent">Admin</span> Dashboard
        </h1>

        {/* Tabs */}
        <div className="admin-tabs">
          <button
            className={`admin-tab ${activeTab === 'tools' ? 'active' : ''}`}
            onClick={() => setActiveTab('tools')}
          >
            Tools ({tools.length})
          </button>
          <button
            className={`admin-tab ${activeTab === 'articles' ? 'active' : ''}`}
            onClick={() => setActiveTab('articles')}
          >
            Articles ({articles.length})
          </button>
        </div>

        {/* Tools Tab */}
        {activeTab === 'tools' && (
          <div className="fade-in">
            <div className="admin-toolbar">
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                Manage AI tools in the directory
              </span>
              <button
                className="btn btn-accent"
                onClick={() => {
                  setEditingTool(null);
                  setShowToolForm(true);
                }}
              >
                + Add Tool
              </button>
            </div>

            {toolsLoading ? (
              <div className="loading-container">
                <div className="loading-spinner"></div>
              </div>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Website</th>
                    <th style={{ width: '120px' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {tools.map((tool) => (
                    <tr key={tool.id}>
                      <td>{tool.name}</td>
                      <td>{tool.category}</td>
                      <td className="truncate">{tool.website_url}</td>
                      <td>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <button
                            className="btn btn-outline btn-sm"
                            onClick={() => {
                              setEditingTool(tool);
                              setShowToolForm(true);
                            }}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDeleteTool(tool.id)}
                          >
                            Del
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {showToolForm && (
              <ToolForm
                initial={editingTool}
                onSave={handleSaveTool}
                onCancel={() => {
                  setShowToolForm(false);
                  setEditingTool(null);
                }}
              />
            )}
          </div>
        )}

        {/* Articles Tab */}
        {activeTab === 'articles' && (
          <div className="fade-in">
            <div className="admin-toolbar">
              <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                Manage articles and blog posts
              </span>
              <button
                className="btn btn-accent"
                onClick={() => {
                  setEditingArticle(null);
                  setShowArticleForm(true);
                }}
              >
                + New Article
              </button>
            </div>

            {articlesLoading ? (
              <div className="loading-container">
                <div className="loading-spinner"></div>
              </div>
            ) : (
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Topic</th>
                    <th>Likes</th>
                    <th style={{ width: '120px' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {articles.map((article) => (
                    <tr key={article.id}>
                      <td className="truncate">{article.title}</td>
                      <td>{article.topic}</td>
                      <td>♥ {article.likes || 0}</td>
                      <td>
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <button
                            className="btn btn-outline btn-sm"
                            onClick={() => {
                              setEditingArticle(article);
                              setShowArticleForm(true);
                            }}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-danger btn-sm"
                            onClick={() => handleDeleteArticle(article.id)}
                          >
                            Del
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {showArticleForm && (
              <ArticleForm
                initial={editingArticle}
                onSave={handleSaveArticle}
                onCancel={() => {
                  setShowArticleForm(false);
                  setEditingArticle(null);
                }}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
