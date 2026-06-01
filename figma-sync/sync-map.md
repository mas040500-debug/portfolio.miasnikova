# Figma ↔ Prototyping Sync Map

> Единственный источник истины для связи Figma-нод и файлов кода.
> nodeId заполняет: design-system-agent (после скрининга Figma).
> Путь к коду и статус обновляет: prototyping-agent.
> Источник nodeId: `design-system/figma-sync/manifest.md`

---

## Параметры Figma

| Параметр | Значение |
|---|---|
| **fileKey** | `oGCQpp4Th88b4YysvpLogQ` |
| **Figma URL** | https://www.figma.com/design/oGCQpp4Th88b4YysvpLogQ/Untitled?node-id=138-2482 |
| **Манифест** | `design-system/figma-sync/manifest.md` |

---

## Карта компонентов

| Figma-компонент | nodeId | Код-файл | Статус |
|---|---|---|---|
| Navigation (макет) | `138:2483` | `prototyping/components/Navigation.tsx` | синхронизировано |
| Navigation CS | `489:126` | `prototyping/components/Navigation.tsx` | ожидает кода — новый CS с Breakpoint prop |
| Nav Link CS | `485:129` | `prototyping/components/ui/NavLink.tsx` | ожидает кода |
| Hero | `138:2497` | `prototyping/components/Hero.tsx` | синхронизировано |
| StatusBadge | `362:92` | `prototyping/components/ui/StatusBadge.tsx` | синхронизировано |
| ProfileCard | `494:391` (мастер-компонент) / `494:392` (instance в HeroSection) | `prototyping/components/Hero.tsx` (встроено) | ожидает кода — Figma Component создан пользователем, нужна реализация с tilt-анимацией |
| Marquee | `138:2512` | `prototyping/components/Marquee.tsx` | синхронизировано |
| StatCounter | `138:2553` | `prototyping/components/ui/StatCounter.tsx` | синхронизировано |
| EducationCard | `138:2563` | `prototyping/components/About.tsx` (встроено) | синхронизировано |
| ToolChip / Chip CS | `301:38` (CS) / `138:2589` (макет) | `prototyping/components/ui/Chip.tsx` | синхронизировано — node-id CS исправлены 2026-05-28 |
| Card/Stat | `301:17` | `prototyping/components/ui/StatCounter.tsx` | ожидает кода — новый отдельный компонент 2026-05-28 |
| SkillCard | `301:16` (CS), инстансы: `378:457`, `378:468`, `378:478`, `378:488` (в ряду 378:386) | `prototyping/components/About.tsx` (встроено) | ожидает кода — nodeId инстансов обновлены |
| PortfolioGrid | `280:85` | `prototyping/components/Portfolio.tsx` | синхронизировано |
| ProjectCard (инстансы в макете) | `523:293`, `523:304`, `523:314`, `523:325` | `prototyping/components/Portfolio.tsx` (ProjectCard) | ожидает кода — инстансы переведены на CS 524:169 |
| ProjectCard CS | `524:169` | `prototyping/components/Portfolio.tsx` (ProjectCard) | ожидает кода — новый Component Set State=Default/Hover (2026-05-28) |
| Button (CTA instance) | `303:4` | `prototyping/components/ui/Button.tsx` | синхронизировано |
| Button Component Set | `451:592` | `prototyping/components/ui/Button.tsx` | устарело — добавлены Size, Content; нужна пересборка с Size/Content props |
| ExperienceSection | `584:178` | `prototyping/components/Experience.tsx` | ожидает кода |
| ExperienceCard Component | `639:212` | `prototyping/components/ui/ExperienceCard.tsx` | ожидает кода — Figma Component создан 2026-05-29; карточки 2/3 — инстансы 641:212 / 643:238 |
| ContactsSection | `654:283` | `prototyping/components/Contacts.tsx` | ожидает кода — создан 2026-05-29 |
| Footer | `656:286` | `prototyping/components/Footer.tsx` | ожидает кода — создан 2026-05-29 |

### Статусы компонентов

| Статус | Значение |
|---|---|
| `ожидает nodeId` | Figma не скрининговался — nodeId неизвестен |
| `ожидает кода` | nodeId известен, код ещё не написан |
| `в работе` | Код пишется |
| `синхронизировано` | Код соответствует Figma-дизайну |
| `устарело` | Figma обновлена — нужна пересборка |

---

## Карта экранов

| Экран | Figma-фрейм nodeId | Код-файл | Статус |
|---|---|---|---|
| Главная страница | `138:2482` | `prototyping/app/page.tsx` | синхронизировано |
| Страница проекта | — | `prototyping/screens/ProjectPage.tsx` | ожидает nodeId |

---

## Токены

| Источник | Файл | Последнее обновление |
|---|---|---|
| Figma Variables → CSS | `design-system/tokens/tokens.css` | 2026-05-29 |
| Figma Variables → JSON | `design-system/tokens/tokens.json` | 2026-05-29 |

При обновлении токенов в Figma → design-system-agent обновляет оба файла токенов → статус токенов здесь обновляется автоматически.

---

## Протокол синхронизации

### Figma → код (после изменений дизайна)

```
design-system-agent:
  1. get_design_context или get_screenshot для изменённой ноды
  2. Обновить nodeId в manifest.md
  3. Обновить этот файл: статус → "устарело"

prototyping-agent:
  4. Прочитать sync-map.md — найти устаревшие компоненты
  5. get_design_context(fileKey, nodeId) для каждого
  6. Пересобрать компонент
  7. Обновить статус → "синхронизировано"
```

### Код → Figma (Code Connect)

```
design-system-agent:
  1. Загрузить /figma-code-connect
  2. get_code_connect_map(fileKey)
  3. Сопоставить компоненты с таблицей выше
  4. send_code_connect_mappings(...)
  5. Обновить статус в этом файле
```

---

## История синхронизаций

| Дата | Что обновлено | Агент |
|---|---|---|
| 2026-05-26 | Создан sync-map, добавлена структура компонентов | оркестратор |
| 2026-05-26 | Первый скрининг — заполнены все nodeId (12 компонентов), статусы → "ожидает кода" | design-system-agent |
| 2026-05-26 | Полная сборка главной страницы (Next.js + Tailwind + Framer Motion). Все 12 компонентов реализованы, статусы → "синхронизировано" | prototyping-agent |
| 2026-05-26 | Исправлены 5 проблем: Hero flex-direction (mobile-first), отступы всех секций (mobile-first), логотип Navigation (SVG → Figma image asset), иконка психологии (inline SVG), hover карточек навыков (backgroundColor #eff0f2) | prototyping-agent |
| 2026-05-28 | Добавлена ExperienceSection (584:178) и ExperienceCard (584:183) — новые компоненты, ожидают кода. mainFrame (138:2482) вырос до 4454px. | design-system-agent |
| 2026-05-28 | Добавлены Card/Stat (301:17) и ToolChip CS (301:38) — новые компоненты. Обновлены node-id. Добавлена Mobile/Tablet типографика в tokens. Обнаружен и исправлен hardcode в Hero itemSpacing (создан Space/hero-gap 126px). PortfolioGrid rows/container привязаны к Space/space-16. | design-system-agent |
| 2026-05-30 | Финальный аудит: обновлены nodeId — ProfileCard instance 504:141→494:392; SkillCard инстансы 138:2610/17/26/35→378:457/468/478/488; ProjectCard инстансы 280:158/86/201/214→523:293/304/314/325. Высота страницы 4603→4617px. Создан AUDIT-FINAL.md. | design-system-agent |
