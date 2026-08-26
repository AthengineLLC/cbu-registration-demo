/* ============================================================
   TEMPORARY LIGHT/DARK TRIAL - shared across the navy app pages
   ============================================================
   Loaded in <head> (not deferred) so the saved theme applies before
   the page paints - no flash. Adds a temporary toggle button at the
   bottom right of every page; the choice is saved in localStorage so
   it follows the user across pages and the app shell. In the real
   app this becomes a user setting and the button goes away. */
(function(){
  var KEY = 'cbu-theme';

  function current(){
    try { return localStorage.getItem(KEY) || 'light'; }
    catch (e) { return 'light'; }
  }

  function apply(theme){
    document.documentElement.classList.toggle('theme-light', theme === 'light');
    var b = document.getElementById('themeToggleBtn');
    if (b) b.textContent = theme === 'light' ? 'Dark mode' : 'Light mode';
  }

  apply(current());

  document.addEventListener('DOMContentLoaded', function(){
    var b = document.createElement('button');
    b.id = 'themeToggleBtn';
    b.type = 'button';
    b.className = 'theme-toggle-btn';
    b.setAttribute('aria-label', 'Toggle light or dark mode');
    b.addEventListener('click', function(){
      var next = current() === 'light' ? 'dark' : 'light';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
    });
    document.body.appendChild(b);
    apply(current());
  });

  /* If another page (e.g. inside the app shell) flips the theme,
     follow it live. */
  window.addEventListener('storage', function(e){
    if (e.key === KEY) apply(current());
  });
})();
