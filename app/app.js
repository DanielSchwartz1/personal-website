// app.js — loaded by index.html and by the legal pages (impressum, dataprivacy).
// Every feature checks that its elements exist, so it is safe on all pages.

// ---- Latest writing: newest posts from the blog ----------------------------
// The blog publishes https://blog.schwartzdaniel.com/latest.json on every
// build. For a local preview on port 4322, read the local blog on 4321.
function feedUrl(section) {
    if (window.location.port === '4322') {
        return window.location.protocol + '//' + window.location.hostname + ':4321/latest.json';
    }
    return section.dataset.feed;
}

function formatDate(iso) {
    return new Date(iso).toLocaleDateString('en-US', {
        year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC'
    });
}

function renderPosts(list, posts) {
    posts.forEach(function (post) {
        // textContent only: post data is never parsed as HTML.
        const li = document.createElement('li');

        const time = document.createElement('time');
        time.dateTime = post.date;
        time.textContent = formatDate(post.date);

        const body = document.createElement('div');
        const link = document.createElement('a');
        link.href = post.url;
        link.textContent = post.title;
        const desc = document.createElement('p');
        desc.textContent = post.description;
        body.append(link, desc);

        li.append(time, body);
        list.append(li);
    });
}

function loadLatestPosts() {
    const section = document.getElementById('writing');
    const list = document.getElementById('latest-posts');
    if (!section || !list) return;

    fetch(feedUrl(section), { headers: { Accept: 'application/json' } })
        .then(function (res) {
            if (!res.ok) throw new Error('HTTP ' + res.status);
            return res.json();
        })
        .then(function (data) {
            const posts = (data.posts || []).filter(function (p) {
                // Only follow links that point to the blog.
                return typeof p.url === 'string' && /^https:\/\/blog\.schwartzdaniel\.com\//.test(p.url);
            });
            if (posts.length) renderPosts(list, posts);
        })
        .catch(function () {
            // Blog unreachable: the "All posts on the blog" link is still there.
        });
}

// ---- Header: shadow after scrolling, highlight the current section --------
function onScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 10);

    let current = '';
    document.querySelectorAll('main section[id]').forEach(function (section) {
        if (window.scrollY >= section.offsetTop - 150) current = section.id;
    });
    document.querySelectorAll('.nav-links a[href^="#"]').forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
}

document.addEventListener('DOMContentLoaded', function () {
    loadLatestPosts();
    onScroll();
});
window.addEventListener('scroll', onScroll, { passive: true });
