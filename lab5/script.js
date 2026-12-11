document.addEventListener('DOMContentLoaded', () => {
    // ---------- Завдання 1: форма ----------
    const fields = [
        { id: 'fullName',  label: 'ПІБ',          rule: /^\p{L}{3,}\s\p{L}\.\p{L}\.$/u },
        { id: 'phone',     label: 'Телефон',      rule: /^\(\d{3}\)-\d{3}-\d{2}-\d{2}$/ },
        { id: 'faculty',   label: 'Факультет',    rule: /^\p{L}{4}$/u },
        { id: 'birthDate', label: 'Дата народж.', rule: /^\d{2}\.\d{2}\.\d{4}$/ },
        { id: 'address',   label: 'Адреса',       rule: /^м\.\s\d{6}$/ }
    ];

    document.getElementById('studentForm').addEventListener('submit', (event) => {
        event.preventDefault();

        let allValid = true;
        fields.forEach((field) => {
            const input = document.getElementById(field.id);
            const isValid = field.rule.test(input.value.trim());
            input.classList.toggle('invalid', !isValid);
            if (!isValid) allValid = false;
        });

        if (!allValid) return;

    const win = window.open('', '_blank', 'width=400,height=300');
    win.document.open();
    win.document.write(`
        <!DOCTYPE html>
        <html lang="uk">
        <head>
            <meta charset="UTF-8">
            <title>Введені дані</title>
        </head>
        <body></body>
        </html>
    `);
    win.document.close();

    fields.forEach((field) => {
        const el = document.getElementById(field.id);
        const val = el && 'value' in el ? String(el.value).trim() : '';
        const p = win.document.createElement('p');
        p.textContent = `${field.label}: ${val}`;
        win.document.body.appendChild(p);
    });
});
    // ---------- Завдання 2: таблиця ----------
    const VARIANT = 26;
    const table = document.getElementById('tableGrid');
    const picker = document.getElementById('colorPicker');

    const randomColor = () =>
        `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)}, ${Math.floor(Math.random() * 256)})`;

    for (let r = 0; r < 6; r++) {
        const tr = table.insertRow();
        for (let c = 0; c < 6; c++) {
            const td = tr.insertCell();
            const number = r * 6 + c + 1;
            td.textContent = number;

            // наведення на клітинку з номером варіанта -> випадковий колір
            if (number === VARIANT) {
                td.addEventListener('mouseover', () => {
                    td.style.background = randomColor();
                });
            }

            // клік -> фарбує клітинку кольором, обраним у палітрі
            td.addEventListener('click', () => {
                td.style.background = picker.value;
            });

            // подвійний клік -> прямокутник від клітинки до правого нижнього кута
            td.addEventListener('dblclick', () => {
                for (let i = r; i < 6; i++) {
                    for (let j = c; j < 6; j++) {
                        table.rows[i].cells[j].style.background = picker.value;
                    }
                }
            });
        }
    }
});
