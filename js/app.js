(function (Namespace) {
    const elements = {
        chart: document.getElementById('chart'),
        chartPolyline: document.getElementById('chart-polyline'),
        chartTotal: document.getElementById('chart-total'),
        alertList: document.getElementById('alert-list'),
        alertCount: document.getElementById('alert-count'),
        eventList: document.getElementById('event-list'),
        eventCount: document.getElementById('event-count'),
        emptyState: document.getElementById('empty-state'),
        healthList: document.getElementById('health-list'),
        timeline: document.getElementById('timeline'),
        search: document.getElementById('search'),
        environment: document.getElementById('environment'),
        simulate: document.getElementById('simulate'),
        refresh: document.getElementById('refresh'),
        saved: document.getElementById('saved'),
        toast: document.getElementById('toast'),
        kpis: {
            events: document.getElementById('kpi-events'),
            alerts: document.getElementById('kpi-alerts'),
            ips: document.getElementById('kpi-ips'),
            latency: document.getElementById('kpi-latency')
        }
    };

    const state = {
        events: Namespace.events.slice(),
        alerts: Namespace.alerts.slice(),
        metrics: { events: 2847, alerts: 7, ips: 312, latency: 42 },
        filter: 'todos',
        query: '',
        environment: 'all',
        range: '24h'
    };

    function normalize(value) {
        return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    }

    function currentTime() {
        return new Date().toLocaleTimeString('pt-BR', { hour12: false });
    }

    function renderChart() {
        const total = Namespace.ui.renderChart(
            elements.chart,
            elements.chartPolyline,
            Namespace.charts[state.range],
            Namespace.alertSeries[state.range]
        );
        elements.chartTotal.textContent = Namespace.ui.number(total);
    }

    function renderEvents() {
        const query = normalize(state.query.trim());
        const filtered = state.events.filter((event) => {
            const matchesLevel = state.filter === 'todos' || event.level === state.filter;
            const matchesEnvironment = state.environment === 'all' || event.environment === state.environment;
            const searchable = normalize(`${event.sourceIp} ${event.type} ${event.message} ${event.level}`);
            return matchesLevel && matchesEnvironment && searchable.includes(query);
        });

        Namespace.ui.renderEvents(elements.eventList, filtered);
        elements.eventCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'registro' : 'registros'}`;
        elements.emptyState.hidden = filtered.length > 0;
    }

    function renderAlerts() {
        Namespace.ui.renderAlerts(elements.alertList, state.alerts);
        elements.alertCount.textContent = String(state.alerts.length);
    }

    function renderAll() {
        renderEvents();
        renderAlerts();
        renderChart();
        Namespace.ui.renderKpis(elements.kpis, state.metrics);
    }

    function randomItem(list) {
        return list[Math.floor(Math.random() * list.length)];
    }

    function addTimelineItem(time, message) {
        const item = document.createElement('li');
        const stamp = document.createElement('time');
        const text = document.createElement('span');
        stamp.textContent = time;
        text.textContent = message;
        item.append(stamp, text);
        elements.timeline.prepend(item);
    }

    function simulate() {
        const templates = [
            Namespace.simulations[0],
            randomItem(Namespace.simulations.slice(1)),
            randomItem(Namespace.simulations.slice(1))
        ];

        const generated = templates.map((template) => ({
            time: currentTime(),
            sourceIp: randomItem(Namespace.ips),
            type: template.type,
            message: template.message,
            level: template.level,
            environment: template.environment
        }));

        state.events.unshift(...generated);

        const critical = generated.find((event) => event.level === 'critico');
        if (critical) {
            state.alerts.unshift({
                severity: 'critico',
                type: critical.type,
                ip: critical.sourceIp,
                count: 5 + Math.floor(Math.random() * 10),
                time: 'agora'
            });
            addTimelineItem(critical.time, `${critical.type} em ${critical.sourceIp} entrou na fila de correlação`);
        }

        state.metrics.events += generated.length;
        state.metrics.alerts += critical ? 1 : 0;
        state.metrics.ips += 2;
        state.metrics.latency = 38 + Math.floor(Math.random() * 10);
        Namespace.charts[state.range][Namespace.charts[state.range].length - 1] += generated.length;
        Namespace.alertSeries[state.range][Namespace.alertSeries[state.range].length - 1] += 1;

        renderAll();
        Namespace.ui.showToast(elements.toast, `${generated.length} eventos simulados adicionados ao fluxo.`);
    }

    function refresh() {
        elements.saved.textContent = 'salvo agora';
        renderAll();
        Namespace.ui.showToast(elements.toast, 'Painel atualizado com os dados mais recentes.');
    }

    document.querySelectorAll('.rail-link').forEach((link) => {
        link.addEventListener('click', () => {
            document.querySelectorAll('.rail-link').forEach((item) => item.classList.remove('is-active'));
            link.classList.add('is-active');
        });
    });

    document.querySelectorAll('[data-range]').forEach((button) => {
        button.addEventListener('click', () => {
            state.range = button.dataset.range;
            document.querySelectorAll('[data-range]').forEach((item) => item.classList.remove('is-active'));
            button.classList.add('is-active');
            renderChart();
        });
    });

    document.querySelectorAll('[data-filter]').forEach((button) => {
        button.addEventListener('click', () => {
            state.filter = button.dataset.filter;
            document.querySelectorAll('[data-filter]').forEach((item) => item.classList.remove('is-active'));
            button.classList.add('is-active');
            renderEvents();
        });
    });

    document.querySelectorAll('.panel-menu').forEach((button) => {
        button.addEventListener('click', () => {
            Namespace.ui.showToast(elements.toast, 'Opções do painel disponíveis na versão completa.');
        });
    });

    elements.search.addEventListener('input', (event) => {
        state.query = event.target.value;
        renderEvents();
    });

    elements.environment.addEventListener('change', (event) => {
        state.environment = event.target.value;
        renderEvents();
    });

    elements.simulate.addEventListener('click', simulate);
    elements.refresh.addEventListener('click', refresh);

    Namespace.ui.renderHealth(elements.healthList, Namespace.health);
    renderAll();
})(window.SiemDemo);
