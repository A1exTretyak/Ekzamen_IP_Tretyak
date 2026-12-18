const form  = document.getElementById('form');
const name  = document.getElementById('name');
const email = document.getElementById('email');
const topic = document.getElementById('topic');
const msg   = document.getElementById('message');
const file  = document.getElementById('file');
const agree = document.getElementById('agree');
const count = document.getElementById('count');
const preview = document.getElementById('preview');

function escapeHtml(str) {
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

msg.addEventListener('input', () => {
    const len = msg.value.trim().length;
    count.textContent = msg.value.length;
    const counter = count.parentElement;
    counter.classList.remove('short', 'ok');
    if (msg.value.length > 0) {
        counter.classList.add(len < 20 ? 'short' : 'ok');
    }
});

function check() {
    const okName  = name.value.trim().length >= 2;
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim());
    const okTopic = topic.value !== '';
    const msgLen  = msg.value.trim().length;
    const okMsg   = msgLen >= 20 && msg.value.length <= 1000;
    const okFile  = !file.files[0] || file.files[0].size <= 2 * 1024 * 1024;
    const okAgree = agree.checked;

    const fields = [
        { el: name,  ok: okName },
        { el: email, ok: okEmail },
        { el: topic, ok: okTopic },
        { el: msg,   ok: okMsg },
        { el: file,  ok: okFile },
        { el: agree, ok: okAgree },
    ];

    fields.forEach(({ el, ok }) => {
        el.classList.toggle('invalid', !ok);
        const field = el.closest('.field');
        if (field) {
            field.classList.toggle('invalid-field', !ok);
        }
    });

    return fields.every(f => f.ok);
}

form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!check()) {
        preview.innerHTML = `
            <div class="preview-card preview-error">
                <div class="alert alert-danger">Исправьте ошибки в форме.</div>
            </div>`;
        return;
    }

    const priority = document.querySelector('input[name="priority"]:checked').value;
    const fileName = file.files[0] ? file.files[0].name : 'не прикреплён';

    preview.innerHTML = `
        <div class="preview-card">
            <h5>Предпросмотр обращения</h5>
            <p><b>Имя:</b> ${escapeHtml(name.value)}</p>
            <p><b>Email:</b> ${escapeHtml(email.value)}</p>
            <p><b>Тема:</b> ${escapeHtml(topic.value)}</p>
            <p><b>Приоритет:</b> ${escapeHtml(priority)}</p>
            <p><b>Сообщение:</b><br>${escapeHtml(msg.value).replace(/\n/g, '<br>')}</p>
            <p><b>Файл:</b> ${escapeHtml(fileName)}</p>
            <div class="alert alert-success">Обращение готово к отправке.</div>
        </div>`;
});

form.addEventListener('reset', () => {
    preview.innerHTML = '';
    count.textContent = '0';
    count.parentElement.classList.remove('short', 'ok');
    form.querySelectorAll('.invalid').forEach(el => el.classList.remove('invalid'));
    form.querySelectorAll('.invalid-field').forEach(el => el.classList.remove('invalid-field'));
});
