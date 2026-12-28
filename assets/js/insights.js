/* insights.js — Build Blogs & Insights cards from the Apsis feed.
   Reads window.APSIS_POSTS (set by blog-feed.js, loaded just before this
   script). If the feed is missing or empty, the belt is hidden and the
   heading plus "View all articles" link remain visible. */
(function () {
    'use strict';

    var track = document.querySelector('.belt-track');
    var wrapper = document.getElementById('blogs-belt');
    var posts = window.APSIS_POSTS;

    if (!Array.isArray(posts) || posts.length === 0 || !track || !wrapper) {
        if (wrapper) {
            wrapper.style.display = 'none';
        }
        return;
    }

    posts.forEach(function (post) {
        var card = document.createElement('article');
        card.className = 'belt-card belt-card--blog';

        var media = document.createElement('div');
        media.className = 'belt-card__media';

        var img = document.createElement('img');
        img.className = 'belt-card__img';
        img.src = post.image || '';
        img.alt = post.alt || '';
        img.loading = 'lazy';
        img.decoding = 'async';
        media.appendChild(img);

        var body = document.createElement('div');
        body.className = 'belt-card__body';

        var meta = document.createElement('div');
        meta.className = 'belt-card__meta';

        var cat = document.createElement('span');
        cat.className = 'belt-card__cat';
        cat.textContent = post.category || '';
        meta.appendChild(cat);

        var hasDate = post.date;
        var hasReadTime = post.readTime;

        if (hasDate || hasReadTime) {
            var dot = document.createElement('span');
            dot.className = 'belt-card__dot';
            dot.textContent = '\u00B7';
            meta.appendChild(dot);

            if (hasDate) {
                var date = document.createElement('span');
                date.textContent = post.date;
                meta.appendChild(date);
            }

            if (hasReadTime) {
                var dot2 = document.createElement('span');
                dot2.className = 'belt-card__dot';
                dot2.textContent = '\u00B7';
                meta.appendChild(dot2);

                var readTime = document.createElement('span');
                readTime.textContent = post.readTime;
                meta.appendChild(readTime);
            }
        }

        body.appendChild(meta);

        var titleWrap = document.createElement('h3');
        titleWrap.className = 'belt-card__title';

        var link = document.createElement('a');
        link.href = post.url || '#';
        link.textContent = post.title || '';
        titleWrap.appendChild(link);

        body.appendChild(titleWrap);

        card.appendChild(media);
        card.appendChild(body);
        track.appendChild(card);
    });
})();
