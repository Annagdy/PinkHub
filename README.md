<div align="center">
  <img src="./public/images/banner.png" alt="PinkHub" width="50%" />
  <h1>PinkHub</h1>
  <p><strong>Sua hub de oportunidades em cor de rosa!</strong></p>
  <p>
    <img src="https://img.shields.io/badge/Next.js-16-3F2622?style=for-the-badge&labelColor=FFC7C7" alt="Next.js" />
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
| **Front-end** | Next.js 16 (App Router + Static Export `out/`), React 19, TypeScript, Tailwind CSS v4, Lucide Icons |
| **Tipografia** | Google Fonts -- `Cherry Bomb One` (títulos) e `Mulish` (textos) |
| **Coletor de Dados** | Python 3.10+, `requests`, `beautifulsoup4`, `python-dotenv`, `psycopg` |
| **Dados** | Arquivos JSON em `src/data/`. PostgreSQL opcional (`collector/schema.sql`) |
| **Automação** | GitHub Actions |
| **Hospedagem** | Exportação estática na **HostGator** |

> ⚠️ **Contas e vagas salvas** ficam apenas no navegador em que foram criadas, pois o site não tem servidor.

---

## 🚀 Como rodar

**Pré-requisitos:** Node.js 20.9 ou superior e Python 3.10 ou superior.

### 1. Clonar e configurar o coletor Python (vagas e notícias reais)

Depois de clonar o repositório, entre na pasta `collector/` e configure o ambiente virtual:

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

#### ⚙️ Variáveis de ambiente (opcionais)
Copie `collector/.env.example` para `collector/.env`. Sem as chaves, o coletor usa apenas as fontes gratuitas que não exigem cadastro.

```env
# Chaves das APIs com vagas do Brasil
ADZUNA_APP_ID=
ADZUNA_APP_KEY=
RAPIDAPI_KEY=
RAPIDAPI_HOST=jsearch.p.rapidapi.com

# Só preencha se quiser sincronizar com um PostgreSQL
DATABASE_URL=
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

---

## 📦 Publicação

### Manual

```bash
npm run build
```
O build gera a pasta **`out/`**. Envie o **conteúdo** dela para a pasta do site na HostGator.

### 🔄 Automática

O workflow `.github/workflows/atualizar-vagas.yml` coleta vagas e dicas, gera o site e o envia por FTPS a cada 6 horas. Também pode ser iniciado na aba **Actions**, em **Run workflow**.

Cadastre em **Settings → Secrets and variables → Actions**:

| Secret | Obrigatório |
| :--- | :--- |
| `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD` | Sim |
| `ADZUNA_APP_ID`, `ADZUNA_APP_KEY`, `RAPIDAPI_KEY` | Não |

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
- **DEV Career RSS** — [dev.to/feed/tag/career](https://dev.to/feed/tag/career) *(artigos sobre carreira)*

### Design e Fontes
- **Cherry Bomb One** & **Mulish** — [fonts.google.com](https://fonts.google.com/)
- **Lucide Icons** — [lucide.dev](https://lucide.dev/)

---


## 🎬 Pitch

- Assista na [página de pitch](https://annabeatrizbarbosade1797442602727.1280091.meusitehostgator.com.br/pitch/)
ou
- Youtube: [link do youtube](https://youtu.be/FxQApMhwH40)