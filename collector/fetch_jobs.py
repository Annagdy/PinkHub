"""Coletor de vagas de APIs públicas para a PinkHub.

Fontes gratuitas sem chave:
- Jobicy API (vagas remotas multi-área)
- Remotive API (vagas remotas em diversas áreas)
- Arbeitnow API (vagas gerais e remotas)

Fontes opcionais para vagas no Brasil (todas as áreas) e LinkedIn/Indeed (via .env):
- Adzuna Brasil API (ADZUNA_APP_ID + ADZUNA_APP_KEY)
- JSearch / RapidAPI (RAPIDAPI_KEY -> busca no LinkedIn, Indeed, Glassdoor)
"""

from __future__ import annotations

import html
import json
import os
import re
from datetime import datetime, timezone
from pathlib import Path
from typing import Any
from urllib.parse import urlparse

import requests
from bs4 import BeautifulSoup
from dotenv import load_dotenv

load_dotenv()

ROOT_DIR = Path(__file__).resolve().parent.parent
OUTPUT_JSON = ROOT_DIR / "src" / "data" / "jobs.json"

DEFAULT_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/131.0.0.0 Safari/537.36"
    ),
    "Accept": "application/json",
}

WOMEN_FOCUS_KEYWORDS = (
    "women",
    "woman",
    "female",
    "mulheres",
    "mulher",
    "afirmativa",
    "diversity",
    "diversidade",
    "inclusion",
    "inclusivo",
    "inclusiva",
    "parental",
    "maternity",
    "maternidade",
    "equal pay",
    "equidade",
)


def clean_html(raw_html: str) -> str:
    """Decodifica entidades HTML, remove tags e normaliza espaços.

    :param raw_html: Texto com HTML, possivelmente vazio.
    :return: Texto puro.
    """
    if not raw_html:
        return ""
    unescaped = html.unescape(html.unescape(raw_html))
    text = BeautifulSoup(unescaped, "html.parser").get_text(separator=" ")
    text = re.sub(r"<[^>]+>", " ", text)
    return re.sub(r"\s+", " ", text).strip()


def slugify(value: str) -> str:
    """Gera identificador seguro para URL estática.

    :param value: Texto de origem.
    :return: Slug com até 60 caracteres, ou ``"vaga"`` se ficar vazio.
    """
    slug = re.sub(r"[^a-z0-9]+", "-", value.lower()).strip("-")
    return slug[:60] or "vaga"


def resolve_company_logo(
    explicit_logo: str | None, company_name: str, job_url: str | None = None
) -> str:
    """Escolhe a logo da empresa.

    Usa a logo da API quando disponível; caso contrário, o favicon do domínio
    da vaga (exceto de agregadores) ou de um domínio deduzido pelo nome.

    :param explicit_logo: URL da logo informada pela API.
    :param company_name: Nome da empresa.
    :param job_url: Link da vaga.
    :return: URL da imagem.
    """
    if explicit_logo and explicit_logo.startswith("http"):
        return explicit_logo
    if job_url:
        host = urlparse(job_url).netloc
        if host and not any(
            agg in host
            for agg in (
                "remotive.com",
                "arbeitnow.com",
                "remoteok.com",
                "themuse.com",
                "adzuna.com",
                "linkedin.com",
            )
        ):
            return f"https://www.google.com/s2/favicons?domain={host}&sz=128"
    guess_domain = f"{slugify(company_name).replace('-', '')}.com"
    return f"https://www.google.com/s2/favicons?domain={guess_domain}&sz=128"


def classify_women_focus(text: str) -> tuple[bool, str]:
    """Classifica o foco em mulheres com base em palavras-chave.

    :param text: Título e descrição da vaga.
    :return: Tupla ``(is_women_focused, selo)``.
    """
    lower = text.lower()
    if any(k in lower for k in ("mulheres", "women", "afirmativa", "female")):
        return True, "Vaga Afirmativa Mulheres"
    if any(k in lower for k in ("maternidade", "parental", "maternity")):
        return True, "Apoio Parental"
    if any(k in lower for k in ("diversidade", "diversity", "inclus")):
        return True, "Ambiente Inclusivo"
    return False, "Aberta a Todas as Pessoas"


def fetch_remotive(limit: int = 40) -> list[dict[str, Any]]:
    """Coleta vagas públicas da Remotive API.

    :param limit: Máximo de vagas a retornar (padrão: 40).
    :return: Lista de vagas no formato de ``JobOpportunity``.
    :raises requests.RequestException: Se a consulta à API falhar.
    """
    url = "https://remotive.com/api/remote-jobs"
    resp = requests.get(url, timeout=20)
    resp.raise_for_status()
    raw_jobs = resp.json().get("jobs", [])[:limit]

    normalized: list[dict[str, Any]] = []
    for item in raw_jobs:
        description = clean_html(item.get("description", ""))
        title = item.get("title", "Vaga")
        company = item.get("company_name", "Empresa")
        published = (item.get("publication_date") or "")[:10] or datetime.now(
            timezone.utc
        ).strftime("%Y-%m-%d")
        is_women_focused, focus_tag = classify_women_focus(f"{title} {description}")

        normalized.append(
            {
                "id": f"remotive-{item.get('id')}-{slugify(title)}",
                "title": title,
                "company": company,
                "companyLogo": resolve_company_logo(
                    item.get("company_logo") or item.get("company_logo_url"),
                    company,
                    item.get("url"),
                ),
                "location": item.get("candidate_required_location") or "Remoto",
                "modality": "Remoto",
                "contractType": "PJ",
                "area": item.get("category") or "Geral",
                "level": "Pleno",
                "isWomenFocused": is_women_focused,
                "womenFocusTag": focus_tag,
                "publishedLabel": f"Publicado em {published}",
                "publishedAt": published,
                "salaryRange": item.get("salary") or "A combinar",
                "summary": description[:220] + ("..." if len(description) > 220 else ""),
                "aboutWork": description[:900],
                "responsibilities": [
                    "Atuação colaborativa com o time distribuído;",
                    "Entrega contínua conforme descrição oficial da vaga.",
                ],
                "requirementsRequired": [
                    "Confira os requisitos completos no link oficial da candidatura."
                ],
                "requirementsNiceToHave": [],
                "benefits": ["Trabalho remoto e horários flexíveis."],
                "companyDescription": f"Oportunidade publicada por {company} via Remotive.",
                "applyUrl": item.get("url") or "https://remotive.com/",
                "sourceApi": "Remotive API",
            }
        )
    return normalized


def fetch_arbeitnow(limit: int = 40) -> list[dict[str, Any]]:
    """Coleta vagas públicas da Arbeitnow API.

    A data de publicação registrada é a data da coleta.

    :param limit: Máximo de vagas a retornar (padrão: 40).
    :return: Lista de vagas no formato de ``JobOpportunity``.
    :raises requests.RequestException: Se a consulta à API falhar.
    """
    url = "https://www.arbeitnow.com/api/job-board-api"
    resp = requests.get(url, timeout=20)
    resp.raise_for_status()
    payload = resp.json()
    raw_data = payload.get("data")
    if isinstance(raw_data, dict):
        raw_jobs = raw_data.get("jobs") or raw_data.get("results") or []
    elif isinstance(raw_data, list):
        raw_jobs = raw_data
    else:
        raw_jobs = payload.get("jobs") or payload.get("results") or []
    raw_jobs = raw_jobs[:limit]

    normalized: list[dict[str, Any]] = []
    for item in raw_jobs:
        description = clean_html(item.get("description", ""))
        title = item.get("title", "Vaga")
        company = item.get("company_name", "Empresa")
        is_remote = bool(item.get("remote"))
        published = datetime.now(timezone.utc).strftime("%Y-%m-%d")
        is_women_focused, focus_tag = classify_women_focus(f"{title} {description}")

        normalized.append(
            {
                "id": f"arbeitnow-{slugify(item.get('slug') or title)}",
                "title": title,
                "company": company,
                "companyLogo": resolve_company_logo(
                    item.get("company_logo"), company, item.get("url")
                ),
                "location": item.get("location") or ("Remoto" if is_remote else "Híbrido"),
                "modality": "Remoto" if is_remote else "Híbrido",
                "contractType": "CLT",
                "area": (item.get("tags") or ["Geral"])[0],
                "level": "Pleno",
                "isWomenFocused": is_women_focused,
                "womenFocusTag": focus_tag,
                "publishedLabel": f"Publicado em {published}",
                "publishedAt": published,
                "salaryRange": "A combinar",
                "summary": description[:220] + ("..." if len(description) > 220 else ""),
                "aboutWork": description[:900],
                "responsibilities": [
                    "Desenvolvimento das atividades descritas na página oficial."
                ],
                "requirementsRequired": [
                    "Confira os requisitos completos no link oficial da candidatura."
                ],
                "requirementsNiceToHave": [],
                "benefits": ["Consulte os benefícios diretamente com a empresa."],
                "companyDescription": f"Oportunidade publicada por {company} via Arbeitnow.",
                "applyUrl": item.get("url") or "https://www.arbeitnow.com/",
                "sourceApi": "Arbeitnow API",
            }
        )
    return normalized


def fetch_jobicy(limit: int = 40) -> list[dict[str, Any]]:
    """Coleta vagas públicas multi-área da Jobicy API (sem chave).

    :param limit: Máximo de vagas a retornar (padrão: 40).
    :return: Lista de vagas no formato de ``JobOpportunity``.
    :raises requests.RequestException: Se a consulta à API falhar.
    """
    url = f"https://jobicy.com/api/v2/remote-jobs?count={limit}"
    resp = requests.get(url, timeout=20, headers={"User-Agent": "PinkHubBot/1.0"})
    resp.raise_for_status()
    raw_jobs = resp.json().get("jobs", [])

    normalized: list[dict[str, Any]] = []
    for item in raw_jobs:
        description = clean_html(item.get("jobDescription") or item.get("jobExcerpt") or "")
        title = clean_html(item.get("jobTitle", "Vaga"))
        company = item.get("companyName", "Empresa")
        published = (item.get("pubDate") or "")[:10] or datetime.now(
            timezone.utc
        ).strftime("%Y-%m-%d")
        is_women_focused, focus_tag = classify_women_focus(f"{title} {description}")
        industries = item.get("jobIndustry") or ["Geral"]
        area = clean_html(industries[0]) if isinstance(industries, list) and industries else "Geral"

        normalized.append(
            {
                "id": f"jobicy-{item.get('id')}-{slugify(title)}",
                "title": title,
                "company": company,
                "companyLogo": resolve_company_logo(
                    item.get("companyLogo"), company, item.get("url")
                ),
                "location": item.get("jobGeo") or "Remoto",
                "modality": "Remoto",
                "contractType": "PJ",
                "area": area,
                "level": item.get("jobLevel") or "Pleno",
                "isWomenFocused": is_women_focused,
                "womenFocusTag": focus_tag,
                "publishedLabel": f"Publicado em {published}",
                "publishedAt": published,
                "salaryRange": "A combinar",
                "summary": description[:220] + ("..." if len(description) > 220 else ""),
                "aboutWork": description[:900],
                "responsibilities": [
                    "Atuação conforme descrição oficial da oportunidade."
                ],
                "requirementsRequired": [
                    "Confira os requisitos completos no link oficial da candidatura."
                ],
                "requirementsNiceToHave": [],
                "benefits": ["Trabalho remoto."],
                "companyDescription": f"Oportunidade publicada por {company} via Jobicy.",
                "applyUrl": item.get("url") or "https://jobicy.com/",
                "sourceApi": "Jobicy API",
            }
        )
    return normalized


def fetch_adzuna_br(limit: int = 40) -> list[dict[str, Any]]:
    """Coleta vagas no Brasil via Adzuna API.

    Retorna lista vazia se ``ADZUNA_APP_ID`` ou ``ADZUNA_APP_KEY`` não existirem.

    :param limit: Máximo de vagas a retornar (padrão: 40).
    :return: Lista de vagas no formato de ``JobOpportunity``.
    :raises requests.RequestException: Se a consulta à API falhar.
    """
    app_id = os.getenv("ADZUNA_APP_ID")
    app_key = os.getenv("ADZUNA_APP_KEY")
    if not app_id or not app_key:
        return []

    url = "https://api.adzuna.com/v1/api/jobs/br/search/1"
    resp = requests.get(
        url,
        params={"app_id": app_id, "app_key": app_key, "results_per_page": limit},
        timeout=20,
    )
    resp.raise_for_status()
    raw_jobs = resp.json().get("results", [])

    normalized: list[dict[str, Any]] = []
    for item in raw_jobs:
        description = clean_html(item.get("description", ""))
        title = clean_html(item.get("title", "Vaga"))
        company = (item.get("company") or {}).get("display_name", "Empresa")
        location_str = (item.get("location") or {}).get("display_name", "Brasil")
        area = (item.get("category") or {}).get("label", "Geral")
        published = (item.get("created") or "")[:10] or datetime.now(
            timezone.utc
        ).strftime("%Y-%m-%d")
        is_women_focused, focus_tag = classify_women_focus(f"{title} {description}")

        normalized.append(
            {
                "id": f"adzuna-br-{item.get('id')}-{slugify(title)}",
                "title": title,
                "company": company,
                "companyLogo": resolve_company_logo(None, company, item.get("redirect_url")),
                "location": location_str,
                "modality": "Remoto" if "remoto" in f"{title} {description}".lower() else "Presencial",
                "contractType": "CLT",
                "area": area,
                "level": "Pleno",
                "isWomenFocused": is_women_focused,
                "womenFocusTag": focus_tag,
                "publishedLabel": f"Publicado em {published}",
                "publishedAt": published,
                "salaryRange": "A combinar",
                "summary": description[:220] + ("..." if len(description) > 220 else ""),
                "aboutWork": description[:900],
                "responsibilities": ["Consulte as atribuições completas na vaga oficial."],
                "requirementsRequired": ["Consulte os requisitos completos na vaga oficial."],
                "requirementsNiceToHave": [],
                "benefits": ["Consulte os benefícios no site oficial."],
                "companyDescription": f"Vaga brasileira publicada por {company} via Adzuna.",
                "applyUrl": item.get("redirect_url") or "https://www.adzuna.com.br/",
                "sourceApi": "Adzuna Brasil API",
            }
        )
    return normalized


def fetch_jsearch_br(limit: int = 10) -> list[dict[str, Any]]:
    """Coleta vagas do LinkedIn/Indeed/Glassdoor no Brasil via JSearch (RapidAPI).

    Retorna lista vazia se ``RAPIDAPI_KEY`` não existir.

    :param limit: Máximo de vagas a retornar (padrão: 10).
    :return: Lista de vagas no formato de ``JobOpportunity``.
    :raises requests.RequestException: Se a consulta à API falhar.
    """
    api_key = os.getenv("RAPIDAPI_KEY")
    if not api_key:
        return []

    rapidapi_host = os.getenv("RAPIDAPI_HOST", "jsearch.p.rapidapi.com").strip() or "jsearch.p.rapidapi.com"
    url = f"https://{rapidapi_host}/search-v2"
    headers = {
        "x-rapidapi-key": api_key.strip(),
        "x-rapidapi-host": rapidapi_host,
    }
    params = {
        "query": "vagas emprego Brasil",
        "num_pages": "1",
        "country": "br",
        "date_posted": "all",
    }
    resp = requests.get(url, headers=headers, params=params, timeout=20)
    if not resp.ok:
        raise requests.HTTPError(
            f"{resp.status_code} ({resp.text[:160]})", response=resp
        )
    payload = resp.json()
    raw_data = payload.get("data")
    if isinstance(raw_data, dict):
        raw_jobs = raw_data.get("jobs") or raw_data.get("results") or []
    elif isinstance(raw_data, list):
        raw_jobs = raw_data
    else:
        raw_jobs = payload.get("jobs") or payload.get("results") or []
    raw_jobs = raw_jobs[:limit]

    normalized: list[dict[str, Any]] = []
    for item in raw_jobs:
        description = clean_html(item.get("job_description", ""))
        title = item.get("job_title", "Vaga")
        company = item.get("employer_name", "Empresa")
        city = item.get("job_city") or ""
        state = item.get("job_state") or ""
        location_str = ", ".join(p for p in (city, state, "Brasil") if p)
        is_remote = bool(item.get("job_is_remote"))
        published = (item.get("job_posted_at_datetime_utc") or "")[:10] or datetime.now(
            timezone.utc
        ).strftime("%Y-%m-%d")
        is_women_focused, focus_tag = classify_women_focus(f"{title} {description}")

        normalized.append(
            {
                "id": f"jsearch-{slugify(item.get('job_id') or title)}",
                "title": title,
                "company": company,
                "companyLogo": resolve_company_logo(
                    item.get("employer_logo"), company, item.get("job_apply_link")
                ),
                "location": "Brasil · Remoto" if is_remote else location_str,
                "modality": "Remoto" if is_remote else "Presencial",
                "contractType": "CLT",
                "area": item.get("job_employment_type") or "Geral",
                "level": "Pleno",
                "isWomenFocused": is_women_focused,
                "womenFocusTag": focus_tag,
                "publishedLabel": f"Publicado em {published}",
                "publishedAt": published,
                "salaryRange": "A combinar",
                "summary": description[:220] + ("..." if len(description) > 220 else ""),
                "aboutWork": description[:900],
                "responsibilities": ["Consulte os detalhes na página oficial da vaga."],
                "requirementsRequired": ["Consulte os requisitos na página oficial da vaga."],
                "requirementsNiceToHave": [],
                "benefits": ["Consulte os benefícios diretamente com a empresa."],
                "companyDescription": f"Oportunidade publicada por {company} ({item.get('job_publisher') or 'LinkedIn/Indeed'}).",
                "applyUrl": item.get("job_apply_link") or "https://www.linkedin.com/jobs/",
                "sourceApi": item.get("job_publisher") or "JSearch (LinkedIn/Indeed)",
            }
        )
    return normalized


def save_to_postgres(jobs: list[dict[str, Any]], database_url: str) -> None:
    """Grava as vagas no PostgreSQL.

    Em vagas já existentes, atualiza título, resumo, foco, selo e link.

    :param jobs: Vagas normalizadas.
    :param database_url: String de conexão do banco.
    :return: Nada.
    :raises psycopg.Error: Se a conexão ou a gravação falhar.
    """
    import psycopg

    sql = """
    INSERT INTO jobs (
      id, title, company, company_logo, location, modality, contract_type,
      area, level, is_women_focused, women_focus_tag, published_label, published_at,
      salary_range, summary, about_work, responsibilities, requirements_required,
      requirements_nice_to_have, benefits, company_description, apply_url, source_api
    ) VALUES (
      %(id)s, %(title)s, %(company)s, %(companyLogo)s, %(location)s, %(modality)s,
      %(contractType)s, %(area)s, %(level)s, %(isWomenFocused)s, %(womenFocusTag)s,
      %(publishedLabel)s, %(publishedAt)s, %(salaryRange)s, %(summary)s, %(aboutWork)s,
      %(responsibilities)s::jsonb, %(requirementsRequired)s::jsonb,
      %(requirementsNiceToHave)s::jsonb, %(benefits)s::jsonb,
      %(companyDescription)s, %(applyUrl)s, %(sourceApi)s
    )
    ON CONFLICT (id) DO UPDATE SET
      title = EXCLUDED.title,
      summary = EXCLUDED.summary,
      is_women_focused = EXCLUDED.is_women_focused,
      women_focus_tag = EXCLUDED.women_focus_tag,
      apply_url = EXCLUDED.apply_url;
    """

    with psycopg.connect(database_url) as conn:
        with conn.cursor() as cur:
            for job in jobs:
                payload = {
                    **job,
                    "companyLogo": job.get("companyLogo") or None,
                    "responsibilities": json.dumps(job["responsibilities"]),
                    "requirementsRequired": json.dumps(job["requirementsRequired"]),
                    "requirementsNiceToHave": json.dumps(job["requirementsNiceToHave"]),
                    "benefits": json.dumps(job["benefits"]),
                }
                cur.execute(sql, payload)
        conn.commit()


def main() -> None:
    """Coleta, deduplica, ordena e salva as vagas em ``src/data/jobs.json``.

    Se ``DATABASE_URL`` existir, também sincroniza o PostgreSQL. Falhas de uma
    fonte são avisadas no terminal e não interrompem as demais.

    :return: Nada.
    """
    collected: list[dict[str, Any]] = []
    for fetcher in (
        fetch_adzuna_br,
        fetch_jsearch_br,
        fetch_jobicy,
        fetch_remotive,
        fetch_arbeitnow,
    ):
        try:
            items = fetcher()
            print(f"[ok] {fetcher.__name__}: {len(items)} vagas")
            collected.extend(items)
        except requests.RequestException as exc:
            print(f"[aviso] Falha ao consultar {fetcher.__name__}: {exc}")

    if not collected:
        print("Nenhuma vaga coletada; mantendo src/data/jobs.json atual.")
        return

    # Remove duplicadas por (título, empresa) e por link de candidatura (applyUrl)
    seen_pairs: set[tuple[str, str]] = set()
    seen_urls: set[str] = set()
    unique_jobs: list[dict[str, Any]] = []
    for job in collected:
        pair_key = (job["title"].strip().lower(), job["company"].strip().lower())
        url_key = job["applyUrl"].strip().lower()
        if pair_key in seen_pairs or url_key in seen_urls:
            continue
        seen_pairs.add(pair_key)
        seen_urls.add(url_key)
        unique_jobs.append(job)

    unique_jobs.sort(key=lambda j: bool(j.get("isWomenFocused")), reverse=True)

    OUTPUT_JSON.write_text(
        json.dumps(unique_jobs, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print(f"Salvas {len(unique_jobs)} vagas únicas em {OUTPUT_JSON}")

    database_url = os.getenv("DATABASE_URL")
    if database_url:
        save_to_postgres(unique_jobs, database_url)
        print("Vagas sincronizadas com o PostgreSQL.")


if __name__ == "__main__":
    main()
