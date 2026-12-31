# Инструкции для агентов

Этот файл читают все агенты перед работой в репозитории Kronos.

Перед любой задачей прочитай остальные документы в `docs/`:

- [PRD.md](PRD.md) — требования к продукту: обзор, проблема, цели, пользователи, фичи MVP, работа без сети и в фоне
- [ARCHITECTURE.md](ARCHITECTURE.md) — устройство приложения: флоу, стек и структура папок
- [RULES.md](RULES.md) — правила разработки: что делать, библиотеки, ошибки и ограничения по коду
- [DESIGN.md](DESIGN.md) — дизайн-система: темы, цвета, блоки, взаимодействия, загрузка, шрифты, язык, сеть, типографика, компоненты, отступы, правила Frontend Design, границы скиллов движения и телефона и HTML-референс `design/index.html`, у каждого экрана своя демка, поля правки блока нет, кнопка почты и телефона сразу открывает главный экран. Прототип приложения — `App.tsx`
- [TASKS.md](TASKS.md) — план реализации: задачи проекта, статусы и подзадачи
- [MEMORY.md](MEMORY.md) — память проекта: текущий статус, решения, баги и изменения
- [Размыления.md](Размыления.md) — размышления о продукте; согласованный текст перенесён в основные доки

Порядок работы:

1. Перед каждым действием прочитай [RULES.md](RULES.md).
2. Прочитай этот файл и все документы выше.
3. Следуй [RULES.md](RULES.md).
4. Сверяй решение с [PRD.md](PRD.md), [ARCHITECTURE.md](ARCHITECTURE.md) и [DESIGN.md](DESIGN.md).
5. Бери текущую работу из [TASKS.md](TASKS.md).
6. Учитывай контекст из [MEMORY.md](MEMORY.md).
7. После каждого действия актуализируй все доки в `docs/`. Делай это постоянно, без напоминаний.
8. При работе с вёрсткой приложения используй скилл [unslop](../.cursor/skills/unslop/SKILL.md), правила взаимодействий и правила загрузки в [DESIGN.md](DESIGN.md).
9. При работе с вёрсткой используй скилл [Frontend Design](https://github.com/AkyRayy/Frontend-Design-SKILLS-for-AI) только в границах DESIGN. Если правило расходится с unslop, DESIGN, шрифтом Сан-Франциско или телефонным экраном, действуют они.
10. При работе с вёрсткой используй скиллы [Ковальски](https://github.com/emilkowalski/skills), [Apple](https://github.com/rshankras/claude-code-apple-skills), [Hooked UX](https://github.com/wondelai/skills/tree/main/hooked-ux) и каталог [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) только в границах DESIGN.
11. При работе с взаимодействиями интерфейса используй справочник [Open UI](https://github.com/21ar/open-ui). Указатель: `.cursor/open-ui/index.json`, поиск: `python3 .cursor/open-ui/lookup.py app <имя>` или `python3 .cursor/open-ui/lookup.py entry <код>`. Гайд и запись бери из репозитория Open UI. Чужие экраны и ассеты не копируй.
