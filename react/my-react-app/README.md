# React Redux Toolkit async example

A React and Vite learning project that loads team members from JSONPlaceholder with Redux Toolkit `createAsyncThunk`. The Redux store tracks the request lifecycle and the UI presents loading, success, and error states.

The interface uses Material UI components and a light/dark theme. It also includes a profile registration form managed by Formik and validated with Yup.

## State and async flow

- `fetchUsers` requests `https://jsonplaceholder.typicode.com/users` and maps the response to the app's user model.
- `App` starts the request when the store is idle and selects the current theme and request status.
- `UserDirectory` selects users, loading status, and errors; it dispatches `fetchUsers` again when the user chooses **Try again**.
- `appSlice` handles `pending`, `fulfilled`, and `rejected` actions. The theme remains a synchronous Redux action.
- JSONPlaceholder does not provide presence data, so online/offline labels are generated from each user's ID for this UI demo.

## Form validation

`src/components/RegistrationForm.tsx` uses Formik to manage name, email, password, and phone fields. Yup checks required values, email format, password strength, and phone number format. Validation messages appear beside their fields. A valid submission shows a local confirmation with the submitted name and email; the password is not displayed or stored.

## Install and run

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Material UI, Formik, and Yup are included in the project dependencies and installed by `npm install`.

Open the local URL printed by Vite (usually `http://localhost:5173`). Create a production build with `npm run build`.

## Project structure

- `src/redux/asyncActions/fetchUsers.ts` defines the async thunk.
- `src/redux/slices/appSlice.ts` stores users, theme, request status, and error state.
- `src/redux/store.ts` configures the Redux store.
- `src/redux/hooks.ts` exports typed Redux hooks.
- `src/main.tsx` provides the store to React through React Redux `Provider`.
- Material UI components provide the responsive cards, status labels, fields, buttons, and theme-aware styling. `App` applies the current Redux theme through MUI's `ThemeProvider`.

## Demo

Not deployed yet. Add the Vercel or Netlify URL here after deployment.
