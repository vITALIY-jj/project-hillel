# React Redux Toolkit — простір команди

Навчальний застосунок на React і Vite. Він демонструє зберігання глобальних даних у Redux Toolkit: списку учасників команди та активної теми інтерфейсу.

## Аналіз стану

- Список користувачів потрібен `UserDirectory` та вкладеним карткам, які показують ім'я, роль і статус онлайн.
- Тема потрібна `App` для підпису кнопки та оформлення сторінки.
- `App` перемикає тему дією `toggleTheme`; `UserDirectory` читає користувачів селектором `selectUsers`.

Раніше ці дані зберігалися в `AppContext`. Тепер вони централізовані у Redux store.

## Встановлення та запуск

Потрібен Node.js з npm.

```bash
npm install
npm run dev
```

Відкрийте адресу, яку Vite покаже в терміналі (зазвичай `http://localhost:5173`). Для production-збірки виконайте `npm run build`.

## Структура Redux

- `src/redux/store.ts` створює store через `configureStore`.
- `src/redux/slices/appSlice.ts` містить початкові дані, reducer `toggleTheme`, action та селектори.
- `src/redux/hooks.ts` надає типізовані хуки `useAppDispatch` і `useAppSelector`.
- `src/main.tsx` підключає store через `Provider` з React Redux.

## Демо

Демо ще не розгорнуте. Після деплою на Vercel або Netlify додайте сюди посилання.
