"""Coletor de notícias, dicas e recomendações externas para a PinkHub.

Preserva os conteúdos editoriais próprios (sourceName == 'Editorial PinkHub')
e adiciona artigos/notícias recentes de APIs públicas e feeds RSS gratuitos
(como DEV Community #womenintech / #career e feeds RSS configurados).
"""

from __future__ import annotations

import json
import re
import xml.etree.ElementTree as ET
from datetime import datetime
from pathlib import Path
from typing import Any

import requests
from bs4 import BeautifulSoup

ROOT_DIR = Path(__file__).resolve().parent.parent
OUTPUT_JSON = ROOT_DIR / "src" / "data" / "tips.json"

RSS_FEEDS: list[tuple[str, str, str]] = [
    ("PrograMaria", "Tecnologia & Mulheres", "https://www.programaria.org/feed/"),
    ("DEV Career", "Carreira", "https://dev.to/feed/tag/career"),
]


def slugify(value: str) -> str:
    """Gera identificador seguro para URL estática.

    :param value: Texto de origem.
    :return: Slug com até 60 caracteres, ou ``"dica"`` se ficar vazio.
    """
    slug = re.sub(r"[^a-z0-9]+", "-", value.lower()).strip("-")
    return slug[:60] or "dica"


def clean_text(raw: str) -> str:
    """Remove HTML e normaliza espaços.

    :param raw: Texto de origem, possivelmente vazio.
    :return: Texto puro.
    """
    if not raw:
        return ""
    text = BeautifulSoup(raw, "html.parser").get_text(separator=" ")
    return re.sub(r"\s+", " ", text).strip()


def fetch_devto_articles(tag: str = "womenintech", limit: int = 4) -> list[dict[str, Any]]:
    """Coleta artigos públicos da API do DEV Community.

    :param tag: Tag pesquisada.
    :param limit: Máximo de artigos.
    :return: Lista de dicas no formato de ``CareerTip``.
    :raises requests.RequestException: Se a consulta falhar.
    """
    url = f"https://dev.to/api/articles?tag={tag}&per_page={limit}"
    resp = requests.get(url, timeout=15)
    resp.raise_for_status()

    items: list[dict[str, Any]] = []
    for art in resp.json():
        title = art.get("title") or "Dica de Carreira"
        article_url = art.get("url") or "https://dev.to/"
        summary = clean_text(art.get("description") or "")
        published = (art.get("published_at") or "")[:10]
        try:
            date_label = datetime.strptime(published, "%Y-%m-%d").strftime("%d %b %Y")
        except ValueError:
            date_label = published or "Recente"

        items.append(
            {
                "id": f"ext-devto-{art.get('id')}-{slugify(title)}",
                "area": "Mulheres & Tech" if tag == "womenintech" else "Carreira",
                "title": title,
                "date": date_label,
                "summary": summary[:220] + ("..." if len(summary) > 220 else ""),
                "imageUrl": art.get("cover_image") or art.get("social_image") or "",
                "imageAlt": title,
                "sourceName": "DEV Community",
                "externalUrl": article_url,
                "paragraphs": [
                    summary or "Leia o artigo completo diretamente na fonte original.",
                    f"Conteúdo selecionado automaticamente de DEV Community (#{tag}) para apoiar sua jornada profissional.",
                ],
                "references": [
                    {"label": f"Artigo original: {title}", "url": article_url},
                    {"label": f"Mais artigos #{tag} no DEV Community", "url": f"https://dev.to/t/{tag}"},
                ],
            }
        )
    return items


def fetch_rss_feed(source_name: str, area: str, feed_url: str, limit: int = 3) -> list[dict[str, Any]]:
    """Coleta notícias e dicas de um feed RSS público.

    :param source_name: Nome exibido da fonte.
    :param area: Área atribuída aos itens.
    :param feed_url: Endereço do feed.
    :param limit: Máximo de itens.
    :return: Lista de dicas no formato de ``CareerTip``.
    :raises requests.RequestException: Se a consulta falhar.
    :raises xml.etree.ElementTree.ParseError: Se o XML for inválido.
    """
    resp = requests.get(feed_url, timeout=15, headers={"User-Agent": "PinkHubBot/1.0"})
    resp.raise_for_status()

    root = ET.fromstring(resp.content)
    channel_items = root.findall(".//item")[:limit]

    items: list[dict[str, Any]] = []
    for entry in channel_items:
        title = (entry.findtext("title") or "Conteúdo").strip()
        link = (entry.findtext("link") or feed_url).strip()
        desc = clean_text(entry.findtext("description") or "")
        pub_date = (entry.findtext("pubDate") or "Recente")[:16]

        items.append(
            {
                "id": f"rss-{slugify(source_name)}-{slugify(title)}",
                "area": area,
                "title": title,
                "date": pub_date,
                "summary": desc[:220] + ("..." if len(desc) > 220 else ""),
                "imageAlt": title,
                "sourceName": source_name,
                "externalUrl": link,
                "paragraphs": [
                    desc or "Resumo indisponível no feed. Acesse a matéria original abaixo.",
                ],
                "references": [
                    {"label": f"Matéria original em {source_name}", "url": link},
                ],
            }
        )
    return items


def main() -> None:
    """Atualiza ``src/data/tips.json``, mantendo os conteúdos editoriais no topo.

    :return: Nada.
    """
    existing: list[dict[str, Any]] = []
    if OUTPUT_JSON.exists():
        existing = json.loads(OUTPUT_JSON.read_text(encoding="utf-8"))

    # Mantém os conteúdos editoriais da PinkHub sempre no topo
    editorial = [t for t in existing if t.get("sourceName") == "Editorial PinkHub"]

    external: list[dict[str, Any]] = []
    for tag in ("womenintech", "career"):
        try:
            external.extend(fetch_devto_articles(tag=tag, limit=3))
        except requests.RequestException as exc:
            print(f"[aviso] Falha ao buscar DEV Community ({tag}): {exc}")

    for source_name, area, feed_url in RSS_FEEDS:
        try:
            external.extend(fetch_rss_feed(source_name, area, feed_url, limit=2))
        except Exception as exc:
            print(f"[aviso] Falha ao buscar RSS {source_name}: {exc}")

    merged = editorial + external
    if not merged:
        print("Nenhum conteúdo disponível; mantendo tips.json atual.")
        return

    OUTPUT_JSON.write_text(
        json.dumps(merged, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print(f"Salvos {len(editorial)} editoriais + {len(external)} externos em {OUTPUT_JSON}")


if __name__ == "__main__":
    main()
