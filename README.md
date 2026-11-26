# SIEM Simplificado (Java + Elasticsearch)

Projeto educacional que centraliza logs, indexa eventos no Elasticsearch e aplica regras de correlação para gerar alertas automáticos.

O repositório traz duas partes: a API Spring Boot, que roda localmente, e um painel web estático publicado no GitHub Pages com dados de demonstração.

## Painel web

O painel em `index.html` foi montado como um console de operação: navegação lateral compacta, breadcrumb, variáveis de dashboard, indicadores em faixa contínua e painéis ligados por linhas finas.

Recursos disponíveis:

- busca por IP, tipo e mensagem;
- filtro por severidade e por ambiente;
- gráfico de barras com linha de alertas e períodos de 1h, 24h e 7d;
- lista de alertas com severidade e IP correlacionado;
- fontes de dados, regra ativa e linha do tempo do incidente;
- botão para simular novos eventos e atualizar o painel;
- layout responsivo para desktop, tablet e celular.

Para abrir localmente, basta abrir o `index.html` no navegador. O site publicado fica em `https://bypaulohx.github.io/SIEM-Simplificado-Java-Elasticsearch-/`.

Os dados exibidos são fictícios e servem para demonstrar a interface. Eles não são lidos da API Java.

## Arquitetura

- API: Spring Boot, porta `8080`
- Armazenamento: Elasticsearch, índice `siem-events`
- Correlação: tarefa agendada que grava alertas em `siem-alerts`
- Visualização: painel estático e, opcionalmente, Kibana

## Pré-requisitos

- Java 17+
- Maven
- Docker + Docker Compose

## Rodando a API localmente

1. Inicie Elasticsearch e Kibana na raiz do repositório:

```bash
docker compose up -d
```

2. Compile e execute a aplicação Java:

```bash
mvn clean package
java -jar target/siem-0.0.1-SNAPSHOT.jar
```

3. Envie um evento de teste:

```bash
curl -X POST http://localhost:8080/api/logs -H "Content-Type: application/json" -d '{"sourceIp":"1.2.3.4","eventType":"FAILED_LOGIN","message":"senha errada"}'
```

## Endpoints

- `POST /api/logs` — ingestão de eventos
- `GET /api/alerts` — lista de alertas
- `GET /api/logs/search?q=...` — busca (prevista, não implementada neste template)

## Regras de correlação

- `BRUTE_FORCE`: 5 eventos `FAILED_LOGIN` do mesmo IP em 10 minutos

## Estrutura

```
.
├── assets/images/  ícones da página
├── css/
│   ├── base.css       variáveis, reset, selos e notificações
│   └── dashboard.css  rail, painéis, gráfico, tabela e responsividade
├── js/
│   ├── data.js        eventos, alertas e séries de demonstração
│   ├── ui.js          renderização do painel
│   └── app.js         filtros, busca, simulação e eventos
├── Alert.java
├── AlertController.java
├── CorrelationService.java
├── LogController.java
├── LogEvent.java
├── LogService.java
├── SiemApplication.java
├── application.yml
├── docker-compose.yml
├── favicon.ico
├── index.html
├── pom.xml
└── README.md
```

## Tecnologias

HTML semântico, CSS com variáveis e grid, JavaScript com módulos em namespace, fontes IBM Plex Sans e IBM Plex Mono. A API usa Java 17, Spring Boot 3.1 e o cliente oficial do Elasticsearch 8.10.

Projeto feito para estudo.

---

Paulo Henrique · [GitHub](https://github.com/Bypaulohx)
