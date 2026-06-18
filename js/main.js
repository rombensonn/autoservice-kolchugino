const form = document.querySelector('.lead-form');

if (form) {
    const phone = form.querySelector('#phone');
    const submit = form.querySelector('.form-submit');
    const firstError = form.querySelector('[aria-invalid="true"]');

    if (firstError) {
        firstError.focus({ preventScroll: true });
    }

    if (phone) {
        phone.addEventListener('input', () => {
            phone.value = phone.value.replace(/[^\d+\-()\s]/g, '');
        });
    }

    form.addEventListener('submit', (event) => {
        if (!submit) {
            return;
        }

        if (form.dataset.staticDemo === 'true') {
            event.preventDefault();

            let notice = form.querySelector('.form-success');
            if (!notice) {
                notice = document.createElement('div');
                notice.className = 'form-success';
                notice.setAttribute('role', 'status');
                form.prepend(notice);
            }

            notice.textContent = 'Демо-версия опубликована на GitHub Pages. Для реальной записи позвоните в сервис.';
            submit.disabled = false;
            submit.textContent = 'Отправить заявку';
            notice.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            return;
        }

        submit.disabled = true;
        submit.dataset.originalText = submit.textContent.trim();
        submit.textContent = 'Отправляем заявку...';
    });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (event) => {
        const target = document.querySelector(link.getAttribute('href'));
        if (!target) {
            return;
        }

        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});
