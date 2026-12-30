#!/usr/bin/env python3
"""Gera os currículos em PDF (uma coluna, legível por ATS) em public/."""
import pathlib
import subprocess
import tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
GH = 'https://github.com/Angeluz20'

CSS = """
@page { size: A4; margin: 8mm 13mm; }
body { margin: 0; font: 9.1pt/1.31 'Noto Sans', Arial, sans-serif; color: #1f2233; }
h1 { margin: 0; font-size: 20pt; line-height: 1.15; }
.role { margin: 0 0 3px; font-size: 11pt; font-weight: 700; color: #4f46c8; }
header p { margin: 0; }
a { color: inherit; text-decoration: none; }
h2 { margin: 8px 0 3px; padding-bottom: 2px; border-bottom: 1px solid #cfd2ea; font-size: 10pt; text-transform: uppercase; color: #4f46c8; }
h3 { margin: 4px 0 0; font-size: 9.6pt; }
p { margin: 0; }
.meta { color: #555a72; font-weight: 400; }
ul { margin: 2px 0 0; padding-left: 15px; }
li { margin-bottom: 1px; }
"""


def link(url, text=None):
    return f'<a href="{url}">{text or url.split("://")[1].rstrip("/")}</a>'


CONTACT = [
    f'{link("mailto:estevao.silva015@gmail.com", "estevao.silva015@gmail.com")} | (92) 99106-2516 | Manaus / AM',
    f'{link("https://angeluz20.github.io/")} | {link("https://github.com/angeluz20")} | '
    f'{link("https://www.linkedin.com/in/est%C3%AAv%C3%A3o-a-11268910b", "linkedin.com/in/estêvão-a-11268910b")}',
    f'Lattes: {link("http://lattes.cnpq.br/9949154439909250")}',
]

PT = dict(
    lang='pt-BR', file='curriculo-estevao-angeluz.pdf', title='Currículo — Estêvão Angeluz',
    role='Desenvolvedor Full Stack',
    headings=['Resumo', 'Habilidades técnicas', 'Experiência profissional', 'Projetos', 'Formação acadêmica', 'Certificações', 'Idiomas'],
    summary='Desenvolvedor Full Stack formado em Ciência da Computação, com foco em Android, Smart TV e sistemas embarcados. No Venturus desde 2025, uso Kotlin, Jetpack Compose, React Native, React e NestJS para entregar de interfaces de tela grande a backends de estoque e automação.',
    skills=[
        ('Frontend', 'React, Next.js, TypeScript, JavaScript'),
        ('Backend', 'Node.js, NestJS, APIs REST, webhooks'),
        ('Mobile e Smart TV', 'Kotlin, Android, Android TV, Jetpack Compose, React Native, C, ESP32, Matter'),
        ('Bancos de dados', 'SQL Server, MySQL, PostgreSQL, SQLite, TypeORM, ETL, AWS'),
        ('DevOps e métodos', 'Git, Docker, CI/CD, Linux, Scrum'),
        ('Inteligência artificial', 'LLMs, NLP, STT, TTS, Claude Code, MCP'),
    ],
    jobs=[
        ('Desenvolvedor Full Stack', 'jan/2025 – atual', 'Venturus, Manaus', 'Web, Mobile, Smart TV e sistemas embarcados, com foco em qualidade e confiabilidade. Experiências sob NDA:', [
            'Desde 2026, assistente de IA por voz para TV e celular: modelos de linguagem, reconhecimento e síntese de voz no próprio dispositivo Android (Kotlin, React Native).',
            'Gestão de estoque ponta a ponta: API central com regras de movimentação, painel web, aplicativo de inventário e deploy automatizado com CI/CD (React, Next.js, NestJS, React Native, SQL Server, PostgreSQL, TypeORM, Docker).',
            'Gateway de webhooks e APIs: filas por destino com retry, backoff e idempotência, para integrações resilientes a falhas externas (Node.js, NestJS, TypeScript, SQL Server, Docker).',
            'Aplicativo mobile offline-first: persistência local, fila de operações pendentes e sincronização em lote (React Native, TypeScript, SQLite, NestJS).',
            'Smart TV: navegação por foco com D-pad e layout adaptativo (Kotlin, Android TV, Jetpack Compose).',
            'Produtividade do time: criação de skills para Claude Code que padronizam revisão de código, verificação de arquitetura, commits, pull requests, QA e relatórios.',
            'Ferramentas internas: aplicativos Android e scripts que facilitam o desenvolvimento e os testes da equipe.',
        ]),
        ('Desenvolvedor de Software', 'mar/2024 – jan/2025', 'ITRIAD (adquirida pelo Venturus), Manaus', 'Projeto web e depois sistemas embarcados: integração do protocolo Matter em um dispositivo ESP32, em C, validada com Siri, Alexa e Google Assistant.', []),
        ('Engenheiro de Dados', 'jun/2023 – dez/2023', 'Compass.UOL, remoto', 'ETL e análise de dados com Amazon S3, AWS Glue, Lambda, Athena e QuickSight.', []),
        ('Estágio em React Native', 'jun/2022 – set/2022', 'Compass.UOL, remoto', 'Aplicativo de filmes em equipe de cinco estagiários: telas, navegação, animações e requisições HTTP.', []),
    ],
    projects=[
        ('Mostra', 'envio de vídeos do celular para a Android TV pela rede local (Kotlin, Jetpack Compose).'),
        ('MonolithTV', 'launcher minimalista para Android TV (Kotlin, Compose for TV).'),
        ('exploratory-charter', 'testes exploratórios com envio de bugs ao Azure DevOps ou Jira (React, JavaScript).'),
    ],
    languages='Inglês: intermediário',
    postgrad=('Pós-graduação em Desenvolvimento Full Stack', 'PUC Minas', '2026 – 2027 (em andamento)'),
    degree=('Bacharelado em Ciência da Computação', 'UNINORTE, Manaus', '2021 – 2025'),
)

EN = dict(
    lang='en', file='resume-estevao-angeluz.pdf', title='Resume — Estêvão Angeluz',
    role='Full Stack Developer',
    headings=['Summary', 'Technical skills', 'Professional experience', 'Projects', 'Education', 'Certifications', 'Languages'],
    summary='Full Stack Developer with a Computer Science degree, focused on Android, Smart TV and embedded systems. At Venturus since 2025, I use Kotlin, Jetpack Compose, React Native, React and NestJS to deliver everything from big-screen interfaces to inventory and automation backends.',
    skills=[
        ('Frontend', 'React, Next.js, TypeScript, JavaScript'),
        ('Backend', 'Node.js, NestJS, REST APIs, webhooks'),
        ('Mobile and Smart TV', 'Kotlin, Android, Android TV, Jetpack Compose, React Native, C, ESP32, Matter'),
        ('Databases', 'SQL Server, MySQL, PostgreSQL, SQLite, TypeORM, ETL, AWS'),
        ('DevOps and methods', 'Git, Docker, CI/CD, Linux, Scrum'),
        ('Artificial intelligence', 'LLMs, NLP, STT, TTS, Claude Code, MCP'),
    ],
    jobs=[
        ('Full Stack Developer', 'Jan 2025 – present', 'Venturus, Manaus', 'Web, Mobile, Smart TV and embedded systems, focused on quality and reliability. Experience under NDA:', [
            'Since 2026, voice AI assistant for TV and phone: language models, speech recognition and synthesis on the Android device itself (Kotlin, React Native).',
            'End-to-end inventory management: central API with movement rules, web panel, inventory app and automated deployment with CI/CD (React, Next.js, NestJS, React Native, SQL Server, PostgreSQL, TypeORM, Docker).',
            'Webhooks and APIs gateway: per-destination queues with retry, backoff and idempotency, for integrations resilient to external failures (Node.js, NestJS, TypeScript, SQL Server, Docker).',
            'Offline-first mobile app: local persistence, pending operations queue and batch sync (React Native, TypeScript, SQLite, NestJS).',
            'Smart TV: focus-based D-pad navigation and adaptive layout (Kotlin, Android TV, Jetpack Compose).',
            'Team productivity: built Claude Code skills that standardize code review, architecture checks, commits, pull requests, QA and reporting.',
            'Internal tooling: Android apps and scripts that support the team\'s development and testing.',
        ]),
        ('Software Developer', 'Mar 2024 – Jan 2025', 'ITRIAD (acquired by Venturus), Manaus', 'A web project, then embedded systems: Matter protocol integration on an ESP32 device in C, validated with Siri, Alexa and Google Assistant.', []),
        ('Data Engineer', 'Jun 2023 – Dec 2023', 'Compass.UOL, remote', 'ETL and data analysis with Amazon S3, AWS Glue, Lambda, Athena and QuickSight.', []),
        ('React Native Intern', 'Jun 2022 – Sep 2022', 'Compass.UOL, remote', 'Movie app built by a team of five interns: screens, navigation, animations and HTTP requests.', []),
    ],
    projects=[
        ('Mostra', 'sends videos from a phone to Android TV over the local network (Kotlin, Jetpack Compose).'),
        ('MonolithTV', 'minimalist Android TV launcher (Kotlin, Compose for TV).'),
        ('exploratory-charter', 'exploratory testing that sends bugs to Azure DevOps or Jira (React, JavaScript).'),
    ],
    languages='English: intermediate',
    postgrad=('Postgraduate program in Full Stack Development', 'PUC Minas', '2026 – 2027 (in progress)'),
    degree=("Bachelor's degree in Computer Science", 'UNINORTE, Manaus', '2021 – 2025'),
)

CERTS = [
    ('AWS Cloud Quest: Cloud Practitioner', 'https://www.credly.com/badges/660e7a2d-7c45-43a7-b99b-845d17d8b0cb/linked_in_profile'),
    ('AWS Partner: Cloud Economics Essentials', 'https://www.credly.com/badges/90ee05a9-bf71-4d97-82b6-cea34513b0a1/linked_in_profile'),
    ('Anthropic: Claude Code in Action', 'https://verify.skilljar.com/c/wwuawe56j4mb'),
    ('Anthropic: Introduction to Model Context Protocol', 'https://verify.skilljar.com/c/fiozju3seu4f'),
]


def html(d):
    h = d['headings']
    out = [f'<!doctype html><html lang="{d["lang"]}"><meta charset="utf-8"><title>{d["title"]}</title><style>{CSS}</style>',
           f'<header><h1>Estêvão Angeluz</h1><p class="role">{d["role"]}</p>', *(f'<p>{c}</p>' for c in CONTACT), '</header>',
           f'<h2>{h[0]}</h2><p>{d["summary"]}</p><h2>{h[1]}</h2>',
           *(f'<p><b>{k}:</b> {v}</p>' for k, v in d['skills']), f'<h2>{h[2]}</h2>']
    for title, period, place, text, items in d['jobs']:
        out.append(f'<h3>{title} | {period} <span class="meta">| {place}</span></h3><p>{text}</p>')
        if items:
            out.append('<ul>' + ''.join(f'<li>{i}</li>' for i in items) + '</ul>')
    out.append(f'<h2>{h[3]}</h2><ul>' + ''.join(f'<li><b>{link(f"{GH}/{n}", n)}</b>: {t}</li>' for n, t in d['projects']) + '</ul>')
    out.append(f'<h2>{h[4]}</h2>')
    for degree, school, years in (d['postgrad'], d['degree']):
        out.append(f'<h3>{degree} | {years} <span class="meta">| {school}</span></h3>')
    out.append(f'<h2>{h[5]}</h2><p>' + ' · '.join(link(u, n) for n, u in CERTS) + '</p>')
    out.append(f'<h2>{h[6]}</h2><p>{d["languages"]}</p>')
    return ''.join(out)


for data in (PT, EN):
    with tempfile.TemporaryDirectory() as tmp:
        page = pathlib.Path(tmp, 'cv.html')
        page.write_text(html(data), encoding='utf-8')
        subprocess.run(['google-chrome', '--headless=new', '--no-pdf-header-footer',
                        f'--print-to-pdf={ROOT / "public" / data["file"]}', page.as_uri()],
                       check=True, capture_output=True)
