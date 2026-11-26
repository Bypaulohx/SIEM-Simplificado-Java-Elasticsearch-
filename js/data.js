window.SiemDemo = window.SiemDemo || {};

window.SiemDemo.events = [
    { time: '14:32:08', sourceIp: '45.83.121.9', type: 'FAILED_LOGIN', message: 'Tentativa de login com senha inválida', level: 'critico', environment: 'producao' },
    { time: '14:31:54', sourceIp: '45.83.121.9', type: 'FAILED_LOGIN', message: 'Tentativa de login com senha inválida', level: 'critico', environment: 'producao' },
    { time: '14:30:12', sourceIp: '10.24.8.17', type: 'PORT_SCAN', message: 'Varredura detectada em portas 22-443', level: 'alto', environment: 'producao' },
    { time: '14:28:47', sourceIp: '177.92.14.38', type: 'SQL_INJECTION', message: 'Payload suspeito em /api/logs', level: 'alto', environment: 'homologacao' },
    { time: '14:26:03', sourceIp: '192.168.12.44', type: 'AUTH_SUCCESS', message: 'Login concluído para o usuário admin', level: 'informativo', environment: 'producao' },
    { time: '14:23:39', sourceIp: '172.18.0.6', type: 'RATE_LIMIT', message: 'Limite de requisições excedido', level: 'medio', environment: 'desenvolvimento' },
    { time: '14:21:15', sourceIp: '203.0.113.27', type: 'MALWARE_HASH', message: 'Hash correspondente em lista de reputação', level: 'critico', environment: 'producao' },
    { time: '14:19:58', sourceIp: '10.24.9.102', type: 'CONFIG_CHANGE', message: 'Alteração no arquivo application.yml', level: 'medio', environment: 'homologacao' },
    { time: '14:17:22', sourceIp: '192.168.12.51', type: 'HEARTBEAT', message: 'Agente respondeu normalmente', level: 'baixo', environment: 'producao' },
    { time: '14:14:06', sourceIp: '198.51.100.73', type: 'FAILED_LOGIN', message: 'Tentativa de login com senha inválida', level: 'alto', environment: 'desenvolvimento' }
];

window.SiemDemo.alerts = [
    { severity: 'critico', type: 'BRUTE_FORCE', ip: '45.83.121.9', count: 14, time: 'há 2 min' },
    { severity: 'critico', type: 'MALWARE_HASH', ip: '203.0.113.27', count: 3, time: 'há 11 min' },
    { severity: 'alto', type: 'PORT_SCAN', ip: '10.24.8.17', count: 8, time: 'há 18 min' },
    { severity: 'medio', type: 'CONFIG_CHANGE', ip: '10.24.9.102', count: 2, time: 'há 31 min' }
];

window.SiemDemo.health = [
    { name: 'Elasticsearch', value: 98, note: '916 ms', warn: false },
    { name: 'API Spring Boot', value: 100, note: '42 ms', warn: false },
    { name: 'CorrelationService', value: 87, note: '30 s', warn: true },
    { name: 'Kibana', value: 96, note: '1,2 s', warn: false }
];

window.SiemDemo.charts = {
    '1h': [12, 18, 14, 22, 19, 27, 31, 24, 29, 35, 42, 38, 33, 40, 46, 51, 44, 48, 55, 62, 58, 64, 71, 66],
    '24h': [30, 22, 18, 15, 12, 14, 20, 28, 38, 52, 65, 71, 68, 74, 81, 77, 69, 73, 88, 95, 84, 76, 68, 59],
    '7d': [420, 380, 450, 510, 470, 590, 640]
};

window.SiemDemo.alertSeries = {
    '1h': [3, 4, 2, 5, 3, 6, 4, 5, 7, 6, 8, 7, 9, 8, 10, 7, 11, 9, 12, 10, 13, 11, 14, 12],
    '24h': [12, 16, 14, 19, 22, 18, 25, 21, 29, 34, 31, 38, 36, 42, 39, 45, 41, 48, 44, 52, 49, 55, 51, 58],
    '7d': [180, 220, 190, 260, 240, 310, 340]
};

window.SiemDemo.simulations = [
    { type: 'FAILED_LOGIN', message: 'Tentativa de login com senha inválida', level: 'critico', environment: 'producao' },
    { type: 'PORT_SCAN', message: 'Varredura detectada em portas 22-443', level: 'alto', environment: 'homologacao' },
    { type: 'RATE_LIMIT', message: 'Limite de requisições excedido', level: 'medio', environment: 'desenvolvimento' },
    { type: 'AUTH_SUCCESS', message: 'Login concluído para o usuário operador', level: 'informativo', environment: 'producao' }
];

window.SiemDemo.ips = ['45.83.121.9', '185.220.101.44', '203.0.113.27', '192.168.12.44', '10.24.8.17', '198.51.100.73'];
