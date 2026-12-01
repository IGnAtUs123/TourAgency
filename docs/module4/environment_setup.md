# Настройка среды разработки

## Выбор стека и IDE

- Язык программирования: JavaScript (Node.js 20). На нём написаны и backend (Express), и frontend (React, Vite), поэтому весь проект использует один язык и один набор инструментов.
- IDE: Visual Studio Code.
- Контроль версий и совместная работа: Git, GitHub. Задачи: Jira. Тестирование: Jest.

## Расширения VS Code

Для проекта используются расширения ESLint, Prettier, EditorConfig for VS Code и SonarQube for IDE. Список рекомендуемых расширений хранится в `.vscode/extensions.json`.

![Рисунок 1 — установленные расширения](img/01_vscode_extensions.png)

## Тема оформления и горячие клавиши

Выбрана тема оформления Тиристическое агенство.

![Рисунок 2 — тема оформления](img/02_vscode_theme.png)

Добавлены собственные сочетания клавиш: `Cmd+Alt+F` запускает форматирование документа, `Cmd+Alt+L` выполняет автоисправление ESLint.

![Рисунок 3 — горячие клавиши](img/03_vscode_keybindings.png)

## Настройки редактора проекта

Файл `.vscode/settings.json` включает Prettier форматтером по умолчанию, форматирование при сохранении и автоисправление ESLint при сохранении.

## Конфигурационные файлы в корне репозитория

| Файл | Назначение |
|---|---|
| `.editorconfig` | единые кодировка, отступы и переводы строк |
| `.prettierrc.json`, `.prettierignore` | настройки форматтера Prettier и список исключений |
| `eslint.config.js` | правила линтера ESLint |
| `.lintstagedrc.json`, `.husky/pre-commit` | автоматическая проверка перед коммитом |
| `jest.config.js` | настройки тестового фреймворка и покрытия |
| `.vscode/settings.json`, `.vscode/extensions.json` | настройки и рекомендуемые расширения VS Code |
| `package.json` | скрипты запуска форматирования, линтера и тестов |

![Рисунок 4 — структура проекта](img/04_project_tree.png)

## Запуск проверок

Установка зависимостей из корня репозитория: `npm install`. Команды `npm run format:check`, `npm run lint`, `npm test` и `npm run test:coverage` описаны в README.
