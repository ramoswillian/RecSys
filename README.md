# 🛍️ RecSys — E-commerce com Recomendação Real-time

> Plataforma de e-commerce minimalista com motor de recomendação real-time baseado em **FastAPI** + **Next.js 14**, orquestrados via **Docker Compose**.

---

## 🧠 Visão Geral

| Camada | Tecnologia | Porta |
|---|---|---|
| **Frontend** | Next.js 14 (App Router) + Tailwind CSS | `3000` |
| **Backend / Brain** | Python FastAPI + Uvicorn | `8000` |

O serviço `brain` expõe uma API REST que futuramente servirá recomendações personalizadas em tempo real. O `web` consome essa API e renderiza a experiência de compra.

---

## 📁 Estrutura do Projeto

```
RecSys/
├── docker-compose.yml      # Orquestração dos serviços
├── .gitignore
├── README.md
│
├── brain/                  # Motor de recomendação (FastAPI)
│   ├── Dockerfile
│   ├── main.py             # Entrypoint da API
│   └── requirements.txt
│
└── web/                    # Frontend (Next.js 14)
    ├── Dockerfile
    ├── package.json
    ├── tailwind.config.js
    ├── tsconfig.json
    └── app/
        ├── layout.tsx
        ├── page.tsx        # Página inicial
        └── globals.css
```

---

## 🚀 Como Rodar

### Pré-requisitos

- [Docker](https://docs.docker.com/get-docker/) instalado e rodando
- Sem necessidade de Node.js ou Python localmente

### Primeira vez

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/RecSys.git
cd RecSys

# Suba os serviços (build + start)
sudo docker compose up --build
```

### Depois do primeiro build

```bash
sudo docker compose up
```

### Rodar em background

```bash
sudo docker compose up -d
```

### Parar tudo

```bash
sudo docker compose down
```

---

## 🔗 Endpoints

| Serviço | URL | Descrição |
|---|---|---|
| Web | http://localhost:3000 | Interface do e-commerce |
| Brain API | http://localhost:8000 | API de recomendação |
| Brain Docs | http://localhost:8000/docs | Swagger UI (automático) |
| Brain Health | http://localhost:8000/health | Health check |

---

## ♻️ Hot-reload

Ambos os serviços rodam em modo desenvolvimento com hot-reload ativo:

- Alterações em `brain/*.py` → uvicorn recarrega automaticamente
- Alterações em `web/app/**` → Next.js faz Fast Refresh no browser

---

## 🗺️ Roadmap

- [ ] Motor de recomendação colaborativa (CF)
- [ ] Banco de dados de produtos (SQLite → PostgreSQL)
- [ ] Autenticação de usuários (JWT)
- [ ] Integração real-time via WebSocket
- [ ] Deploy em produção (Railway / Render)

---

<p align="center">Feito com ☕ e vibe coding</p>
