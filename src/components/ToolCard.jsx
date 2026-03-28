export default function ToolCard({ tool }) {
  const handleClick = () => {
    if (tool.website_url) {
      window.open(tool.website_url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="tool-card" onClick={handleClick} role="button" tabIndex={0}>
      <div className="tool-card-header">
        <div className="tool-card-icon">
          {tool.icon_url ? (
            <img src={tool.icon_url} alt={tool.name} loading="lazy" />
          ) : (
            <span className="fallback-icon">🤖</span>
          )}
        </div>
        <div>
          <div className="tool-card-name">{tool.name}</div>
          <div className="tool-card-category">{tool.category}</div>
        </div>
      </div>
      <div className="tool-card-description">{tool.description}</div>
      <span className="tool-card-arrow">↗</span>
    </div>
  );
}
