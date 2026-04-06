* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: #f9f9f7;
  color: #1a1a18;
  min-height: 100vh;
}

.app {
  max-width: 800px;
  margin: 0 auto;
  padding: 2rem 1.5rem;
}

.header { margin-bottom: 1.75rem; }
.header h1 { font-size: 24px; font-weight: 500; }
.header p { font-size: 14px; color: #666; margin-top: 4px; }

.section-label { font-size: 12px; color: #888; margin-bottom: 8px; }

.topics-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 1.25rem;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid #ddd;
  font-size: 13px;
  cursor: pointer;
  background: #fff;
  color: #1a1a18;
  font-family: inherit;
}

.chip.active {
  background: #e8f0fe;
  color: #1a56db;
  border-color: #c3d3fa;
}

.chip .remove {
  font-size: 16px;
  line-height: 1;
  color: #1a56db;
  cursor: pointer;
}

.add-btn { border-style: dashed; }

.add-row {
  display: flex;
  gap: 8px;
  margin-bottom: 1.75rem;
  flex-wrap: wrap;
}

.add-row input {
  flex: 1;
  min-width: 180px;
  max-width: 280px;
  padding: 0 12px;
  height: 36px;
  border-radius: 8px;
  border: 1px solid #ddd;
  font-size: 14px;
  font-family: inherit;
  background: #fff;
  outline: none;
}

.add-row input:focus { border-color: #1a56db; }

.fetch-btn {
  padding: 0 20px;
  height: 36px;
  border-radius: 8px;
  border: none;
  background: #1a56db;
  color: #fff;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  font-family: inherit;
}

.fetch-btn:disabled { opacity: 0.4; cursor: not-allowed; }
.fetch-btn:hover:not(:disabled) { background: #1647b8; }

.error-msg {
  background: #fef2f2;
  color: #b91c1c;
  border-radius: 8px;
  padding: 0.75rem 1rem;
  font-size: 13px;
  margin-bottom: 1rem;
  border: 1px solid #fecaca;
}

.loading-card {
  background: #f0f0ee;
  border-radius: 12px;
  padding: 2rem;
  text-align: center;
}

.loading-text { font-size: 14px; color: #555; }
.loading-sub { font-size: 12px; color: #999; margin-top: 6px; }

.empty-state {
  text-align: center;
  padding: 3.5rem 1rem;
  color: #888;
  font-size: 14px;
}

.empty-icon { font-size: 36px; margin-bottom: 12px; }

.news-grid { display: flex; flex-direction: column; gap: 12px; }

.news-card {
  background: #fff;
  border: 1px solid #e8e8e4;
  border-radius: 12px;
  padding: 1.1rem 1.25rem;
}

.news-card-top {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.topic-badge {
  font-size: 11px;
  padding: 3px 9px;
  border-radius: 999px;
  background: #e8f0fe;
  color: #1a56db;
  font-weight: 500;
}

.news-date { font-size: 12px; color: #aaa; }

.news-title {
  font-size: 15px;
  font-weight: 500;
  margin-bottom: 6px;
  line-height: 1.4;
}

.news-summary {
  font-size: 13px;
  color: #555;
  line-height: 1.65;
}

.news-importance {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
}

.imp-label { font-size: 12px; color: #aaa; }

.imp-track {
  flex: 1;
  height: 4px;
  background: #ebebeb;
  border-radius: 2px;
  overflow: hidden;
}

.imp-bar {
  height: 100%;
  background: #1a56db;
  border-radius: 2px;
  transition: width 0.4s ease;
}

.imp-value { font-size: 12px; color: #1a56db; font-weight: 500; }

@media (max-width: 500px) {
  .app { padding: 1.25rem 1rem; }
  .fetch-btn { width: 100%; }
  .add-row input { max-width: 100%; }
}
