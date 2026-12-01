# Лабораторная работа №6 — React + Redux Toolkit

## Что реализовано
- Redux Toolkit Store с состояниями `auth`, `filters`, `beamMarks`.
- `configureStore` с Redux Thunk middleware (встроен по умолчанию) и поддержкой Redux DevTools.
- Фильтры марки/цены/прочности хранятся в Redux.
- Авторизация и выход сделаны через Axios с ручными Redux actions, без `createAsyncThunk`.
- Получение/создание/удаление/лайк марок реализованы через `createAsyncThunk`.
- Гостевой fallback на `src/data/mock.ts` при недоступности API; fallback не используется для авторизованного пользователя.
- Vite proxy: `/api` для backend и `/s3` для MinIO.
- Защищённая страница добавления, состояние загрузки и блокировка кнопок.

## Запуск
1. Скопируйте `.env.example` в `.env` и укажите реальные адреса backend и MinIO.
2. `npm install`
3. `npm run dev`
4. Для проверки production-сборки: `npm run build`.

## ВАЖНО: согласование с backend
В исходном архиве лабораторной №5 отсутствует backend и OpenAPI/Swagger-файл. Поэтому пути ниже являются ожидаемым контрактом-заготовкой, их необходимо сверить с вашим сервером:
- `POST /auth/login` — тело `{ email, password }`, сервер устанавливает JWT/session cookie через `Set-Cookie`.
- `POST /auth/logout`
- `GET /beam-marks` — query-параметры `name`, `priceFrom`, `priceTo`, `strengthFrom`, `strengthTo`, ответ — массив `BeamMark`.
- `POST /beam-marks`
- `DELETE /beam-marks/{id}`
- `POST /beam-marks/{id}/like`

Формат `BeamMark` определён в `src/types.ts`. Если реальные DTO/пути отличаются, измените только `src/api/beamMarksApi.ts` и вызов авторизации в `src/store/slices/authSlice.ts`.

## Swagger codegen
Когда backend запущен и OpenAPI доступен:
- Установите `SWAGGER_URL` в `.env` (например, `http://localhost:8000/openapi.json`).
- Выполните `npm run api:generate`.
- Генератор создаст Axios-клиент в `src/api/generated/Api.ts`.
- Используйте методы сгенерированного клиента внутри `createAsyncThunk` в `src/store/slices/beamMarksSlice.ts`, предварительно сопоставив имена методов с `operationId` в вашей спецификации.

Сгенерированный клиент нельзя достоверно подготовить без самого Swagger/OpenAPI документа; `beamMarksApi.ts` сейчас служит адаптером предполагаемого REST-контракта.

## Cookie и F5
Redux не сохраняет `isAuthenticated` в localStorage: после F5 состояние интерфейса становится гостевым. Cookie остаётся только если backend выставил её с корректными `Path`, `SameSite` и `Secure` атрибутами. Для cross-site cookie backend должен корректно настроить CORS и credentials; при использовании Vite proxy запрос браузера идёт на same-origin.

## Скриншоты
1–2: остановить backend, открыть плитку и ленту (mock).
3–6: включить backend, показать страницы и авторизованный интерфейс.
7–8: изменить данные в БД и обновить плитку.
9: войти, показать Redux `auth=true`, F5, показать Redux `auth=false` и cookie в Application.
10: выполнить пользовательский endpoint в Insomnia/Postman с cookie (точный endpoint зависит от backend).
11: Redux DevTools — `auth`, `filters`, `beamMarks`.
12–14: показать Axios-клиент Swagger и его вызов внутри thunk.
15: Network — URL вида `/api/...` через Vite proxy.
16: Network — изображения/видео через `/s3/...` или реальные URL MinIO.
