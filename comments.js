(function () {
  var SUPABASE_URL     = 'https://nrwqzxxqivsknkxusdjq.supabase.co';
  var SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5yd3F6eHhxaXZza25reHVzZGpxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU4NzQzNDEsImV4cCI6MjA5MTQ1MDM0MX0.XIsvFBQ1MfP2RtVZEJ7V8puD0-willRK1MoigskOLkU';
  var POST_SLUG = document.querySelector('.comments-section').dataset.post;

  var listEl = document.getElementById('comments-list');
  var form   = document.getElementById('comment-form');
  var nameEl = document.getElementById('comment-name');
  var msgEl  = document.getElementById('comment-message');
  var errEl  = document.getElementById('comment-form-error');
  var btn    = document.getElementById('comment-submit-btn');

  // Guard: verify Supabase CDN loaded before doing anything
  if (typeof window.supabase === 'undefined') {
    console.error('[Comments] Supabase CDN failed to load. window.supabase is undefined.');
    listEl.innerHTML = '<p class="comments-empty">Could not initialize comments. Please refresh the page.</p>';
    return;
  }

  var client = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  function esc(s) {
    return String(s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  async function load() {
    listEl.innerHTML = '<p class="comments-loading">Loading comments...</p>';
    var res = await client
      .from('comments')
      .select('id,name,message,created_at')
      .eq('post_slug', POST_SLUG)
      .order('created_at', { ascending: true });
    if (res.error) {
      console.error('[Comments] fetch error:', res.error);
      listEl.innerHTML = '<p class="comments-empty">Could not load comments. Please refresh the page.</p>';
      return;
    }
    if (!res.data || res.data.length === 0) {
      listEl.innerHTML = '<p class="comments-empty">No comments yet. Be the first to leave one.</p>';
      return;
    }
    listEl.innerHTML = res.data.map(function (c) {
      var d  = new Date(c.created_at);
      var ds = d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
             + ' \u00b7 '
             + d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
      return '<div class="comment-card">'
        + '<div class="comment-author">' + esc(c.name) + '</div>'
        + '<div class="comment-date">' + ds + '</div>'
        + '<div class="comment-message">' + esc(c.message) + '</div>'
        + '</div>';
    }).join('');
  }

  btn.disabled = false;
  form.addEventListener('submit', async function (e) {
    e.preventDefault();
    errEl.style.display = 'none';
    var name = nameEl.value.trim();
    var msg  = msgEl.value.trim();
    if (!name || !msg) {
      errEl.textContent = 'Please enter your name and a message.';
      errEl.style.display = 'block';
      (!name ? nameEl : msgEl).focus();
      return;
    }
    var hp = document.getElementById('comment-hp');
    if (hp && hp.value.length > 0) return;
    btn.disabled = true;
    btn.textContent = 'Posting\u2026';
    var res = await client
      .from('comments')
      .insert([{ post_slug: POST_SLUG, name: name, message: msg }]);
    btn.disabled = false;
    btn.textContent = 'Post comment';
    if (res.error) {
      console.error('[Comments] insert error:', res.error);
      errEl.textContent = 'Comment could not be posted. Please try again.';
      errEl.style.display = 'block';
      return;
    }
    nameEl.value = '';
    msgEl.value  = '';
    await load();
  });

  load();
})();
