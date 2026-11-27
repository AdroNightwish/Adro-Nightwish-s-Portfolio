(() => {
    const nav = document.querySelector('.main-nav');
    const toggle = document.querySelector('.nav-toggle');

    if (nav && toggle) {
        toggle.addEventListener('click', () => {
            const opened = nav.classList.toggle('open');
            toggle.setAttribute('aria-expanded', String(opened));
        });
    }

    const copy = document.getElementById('copy-discord');

    if (copy) {
        copy.addEventListener('click', async () => {
            const username = document.getElementById('discord-name').textContent.trim();
            const status = document.getElementById('copy-status');

            try {
                await navigator.clipboard.writeText(username);
                status.textContent = 'Username copied. Send a friend request on Discord.';
            } catch (_) {
                status.textContent = 'Your Discord username is Shinigami_9119. Select and copy it manually if clipboard access is unavailable.';
            }
        });
    }
})();