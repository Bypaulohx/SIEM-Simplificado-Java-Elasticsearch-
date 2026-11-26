window.SiemDemo = window.SiemDemo || {};

(function (Namespace) {
    let toastTimer = null;

    function create(tag, className, text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    function number(value) {
        return value.toLocaleString('pt-BR');
    }

    function renderChart(container, line, values, alertValues) {
        const maximum = Math.max(...values);
        const fragment = document.createDocumentFragment();

        values.forEach((value) => {
            const bar = create('div', 'bar');
            bar.style.height = `${Math.max(5, Math.round((value / maximum) * 100))}%`;
            bar.title = `${number(value)} eventos`;
            fragment.append(bar);
        });

        container.replaceChildren(fragment);

        const alertMaximum = Math.max(...alertValues);
        const points = values.map((value, index) => {
            const x = values.length === 1 ? 0 : (index / (values.length - 1)) * 100;
            const alertIndex = Math.min(index, alertValues.length - 1);
            const y = 100 - Math.max(5, Math.round((alertValues[alertIndex] / alertMaximum) * 100));
            return `${x.toFixed(2)},${y}`;
        }).join(' ');

        line.setAttribute('points', points);
        container.setAttribute('aria-label', `Gráfico com ${values.length} pontos. Volume máximo de ${number(maximum)} eventos.`);
        return values.reduce((total, value) => total + value, 0);
    }

    function renderEvents(tableBody, events) {
        const fragment = document.createDocumentFragment();

        events.forEach((event, index) => {
            const row = create('tr');
            row.append(create('td', 'index', String(index + 1).padStart(2, '0')));
            row.append(create('td', 'mono', event.time));
            row.append(create('td', 'mono', event.sourceIp));
            row.append(create('td', 'mono', event.type));
            row.append(create('td', 'message', event.message));

            const levelCell = create('td');
            levelCell.append(create('span', `level level-${event.level}`, event.level));
            row.append(levelCell);

            fragment.append(row);
        });

        tableBody.replaceChildren(fragment);
    }

    function renderAlerts(container, alerts) {
        const fragment = document.createDocumentFragment();

        alerts.forEach((alert) => {
            const item = create('article', 'alert-item');
            item.dataset.level = alert.severity;

            const top = create('div', 'alert-top');
            top.append(create('span', `severity severity-${alert.severity}`, alert.severity));
            top.append(create('time', '', alert.time));
            item.append(top);

            const main = create('div', 'alert-main');
            main.append(create('strong', '', alert.type));
            main.append(create('span', '', alert.ip));
            item.append(main);

            item.append(create('p', 'alert-foot', `${alert.count} eventos correlacionados · janela 10m`));
            fragment.append(item);
        });

        container.replaceChildren(fragment);
    }

    function renderHealth(container, services) {
        const fragment = document.createDocumentFragment();

        services.forEach((service) => {
            const item = create('div', 'health-item');
            const head = create('div', 'health-item-head');
            head.append(create('span', '', service.name));
            head.append(create('span', '', service.note));
            item.append(head);

            const meter = create('div', `meter${service.warn ? ' is-warn' : ''}`);
            const fill = create('i');
            fill.style.width = `${service.value}%`;
            meter.append(fill);
            item.append(meter);
            fragment.append(item);
        });

        container.replaceChildren(fragment);
    }

    function renderKpis(elements, metrics) {
        elements.events.textContent = number(metrics.events);
        elements.alerts.textContent = number(metrics.alerts);
        elements.ips.textContent = number(metrics.ips);
        elements.latency.textContent = `${metrics.latency} ms`;
    }

    function showToast(element, message) {
        clearTimeout(toastTimer);
        element.textContent = message;
        element.hidden = false;
        requestAnimationFrame(() => element.classList.add('is-visible'));
        toastTimer = setTimeout(() => {
            element.classList.remove('is-visible');
            element.hidden = true;
        }, 3200);
    }

    Namespace.ui = {
        number,
        renderChart,
        renderEvents,
        renderAlerts,
        renderHealth,
        renderKpis,
        showToast
    };
})(window.SiemDemo);
