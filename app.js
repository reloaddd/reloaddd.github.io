/* ============================================================
   Field Notes — shared app logic
   ============================================================ */

const FN = (() => {

  function initTheme(){
    const saved = localStorage.getItem('fn-theme');
    const theme = saved || 'light';
    document.documentElement.setAttribute('data-theme', theme);
    const btn = document.getElementById('theme-toggle');
    if(btn){
      btn.textContent = theme === 'dark' ? '☀' : '☾';
      btn.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme');
        const next = cur === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('fn-theme', next);
        btn.textContent = next === 'dark' ? '☀' : '☾';
      });
    }
  }

  async function loadPosts(){
    // Merge published posts.json with any local drafts published via the editor (demo/local use)
    let base = [];
    try{
      const res = await fetch('posts.json');
      base = await res.json();
    }catch(e){
      console.error('Could not load posts.json', e);
    }
    let local = [];
    try{
      local = JSON.parse(localStorage.getItem('fn-local-posts') || '[]');
    }catch(e){ local = []; }
    const all = [...local, ...base];
    all.sort((a,b) => new Date(b.date) - new Date(a.date));
    return all;
  }

  function readingTime(markdown){
    const words = (markdown || '').trim().split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 200));
  }

  function formatDate(iso){
    const d = new Date(iso + 'T00:00:00');
    return d.toLocaleDateString('en-US', { year:'numeric', month:'short', day:'numeric' });
  }

  function escapeHtml(str){
    return (str || '').replace(/[&<>"']/g, m => ({
      '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
    }[m]));
  }

  // Minimal markdown renderer (no external deps needed, but uses marked.js if present)
  function renderMarkdown(md){
    if(window.marked){
      window.marked.setOptions({ breaks:true });
      return window.marked.parse(md || '');
    }
    // fallback: very small markdown subset
    let html = escapeHtml(md || '');
    html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
    html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
    html = html.replace(/\*\*(.*?)\*\*/gim, '<b>$1</b>');
    html = html.replace(/\*(.*?)\*/gim, '<i>$1</i>');
    html = html.replace(/\n\n/gim, '</p><p>');
    return `<p>${html}</p>`;
  }

  return { initTheme, loadPosts, readingTime, formatDate, escapeHtml, renderMarkdown };
})();
