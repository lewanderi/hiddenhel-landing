document.querySelectorAll('.signup-form').forEach(form => {
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = form.querySelector('input[type="email"]').value;

        const btn = form.querySelector('button[type="submit"]');  // [+]

        btn.innerHTML = '<span class="spinner"></span>';  // [+]
        btn.disabled = true;  // [+]

        await fetch('https://buttondown.com/api/emails/embed-subscribe/leevi_aroviita', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: `email=${encodeURIComponent(email)}`
        });

        form.style.display = 'none';
        form.nextElementSibling.style.display = 'block';
    });
});