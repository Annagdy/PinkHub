<div align="center">
  <img src="./public/images/logo.svg" alt="PinkHub Logo" width="88" />
  <h1>PinkHub</h1>
  <p><strong>Sua hub rosa de oportunidades!</strong></p>
  <p>
    <img src="https://img.shields.io/badge/Next.js-15-3F2622?style=for-the-badge&labelColor=FFC7C7" alt="Next.js" />
    <img src="https://img.shields.io/badge/Python-3.10+-3F2622?style=for-the-badge&labelColor=F5F0E6" alt="Python" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-3F2622?style=for-the-badge&labelColor=F3C9D5" alt="Tailwind CSS" />
  </p>
</div>

---

## 🌸 O que é

A **PinkHub** é uma plataforma de oportunidades e carreira com foco em **mulheres** -- destacando vagas afirmativas, programas inclusivos e benefícios parentais no topo, enquanto também reúne vagas abertas a todas as pessoas para garantir volume e diversidade de áreas.

Além do buscador de vagas com filtros, o site traz a seção **Dicas e Recomendações** em formato de **mini-jornais**, com conteúdos editoriais e matérias externas para apoiar cada próximo passo profissional.

> 🎨 **Paleta & Identidade:** Rosa pastel (`#FFC7C7` / `#F3C9D5`), Creme (`#F5F0E6`) e Marrom Espresso (`#3F2622`), com as fontes **Cherry Bomb One** e **Mulish**.

---

## 🛠️ Tecnologias utilizadas

| Camada | Tecnologias |
| :--- | :--- |
| **Front-end** | Next.js 15 (App Router + Static Export `out/`), React 19, TypeScript, Tailwind CSS v4, Lucide Icons |
| **Tipografia** | Google Fonts -- `Cherry Bomb One` (títulos) e `Mulish` (textos) |
| **Coletor de Dados** | Python 3.10+, `requests`, `beautifulsoup4`, `python-dotenv`, `psycopg` |
| **Banco de Dados** | PostgreSQL (`collector/schema.sql`) -- obrigatório em produção para perfis, vagas salvas e atualização contínua (ex.: Supabase / Neon / VPS) |
| **Hospedagem alvo** | Exportação estática compatível com **HostGator** (`public_html`) |

---

## 🚀 Como rodar

### 1. Clonar e configurar o coletor Python (vagas e notícias reais)

Entre na pasta `collector/` e configure o ambiente virtual:

#### 🪟 Windows (PowerShell)
```powershell
cd collector
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```
> *Se o PowerShell bloquear a execução de scripts, rode antes:* `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`

#### 🍎 macOS / 🐧 Linux (Bash/Zsh)
```bash
cd collector
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

#### ⚙️ Variáveis de ambiente (Banco PostgreSQL obrigatório + APIs do Brasil)
Copie `collector/.env.example` para `collector/.env` e configure sua `DATABASE_URL` (e as chaves das APIs do Brasil):
```env
DATABASE_URL=postgresql://usuario:senha@host:5432/pinkhub
ADZUNA_APP_ID=
ADZUNA_APP_KEY=
RAPIDAPI_KEY=
RAPIDAPI_HOST=jsearch.p.rapidapi.com
```

#### ▶️ Atualizar vagas e dicas
Com a `.venv` ativa dentro de `collector/`:
```bash
python fetch_jobs.py
python fetch_tips.py
```

---

### 2. Rodar o site Next.js

Na raiz do projeto (`PinkHub/`):

```bash
npm install
npm run dev
```
Acesse `http://localhost:3000` no navegador.

#### 📦 Gerar arquivos estáticos para a HostGator
```bash
npm run build
```
O build gera a pasta **`out/`**, pronta para ser enviada para a pasta `public_html` da HostGator.

---

## 🔗 Referências para APIs e recursos públicos

### APIs e Feeds de Vagas
- **Adzuna Brasil API** — [developer.adzuna.com](https://developer.adzuna.com/) *(vagas brasileiras em múltiplas áreas)*
- **JSearch (RapidAPI)** — [rapidapi.com](https://rapidapi.com/) *(agregação de vagas públicas como LinkedIn, Indeed e Glassdoor)*
- **Jobicy API** — [jobicy.com/api/v2/remote-jobs](https://jobicy.com/api/v2/remote-jobs) *(vagas remotas multi-área, sem chave)*
- **Remotive API** — [remotive.com/api/remote-jobs](https://remotive.com/api/remote-jobs) *(vagas remotas, sem chave)*
- **Arbeitnow API** — [arbeitnow.com/api/job-board-api](https://www.arbeitnow.com/api/job-board-api) *(vagas gerais e remotas, sem chave)*

### APIs e Feeds de Notícias / Dicas
- **DEV Community API** — [dev.to/api/articles](https://dev.to/api/articles) *(artigos `#womenintech` e `#career`)*
- **PrograMaria RSS** — [programaria.org/feed](https://www.programaria.org/feed/) *(conteúdos de mulheres na tecnologia)*

### Design e Fontes
- **Cherry Bomb One** & **Mulish** — [fonts.google.com](https://fonts.google.com/)
- **Lucide Icons** — [lucide.dev](https://lucide.dev/)

---

## 🎬 Links futuros

- **Pitch (vídeo):** *Em breve — link do vídeo de apresentação do projeto será adicionado aqui.*
