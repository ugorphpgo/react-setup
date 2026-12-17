# Decision log — Weather Dashboard (Task 1)

## 2026-12-11 — State tool for the saved-locations collection

- **Did:** Decision only — no feature code yet.
- **Options considered:** `useState` vs `useReducer` for the saved-locations collection + per-item fetch lifecycle. Reading: `docs/hooks.md` → _Basic Hooks_ (`useState`), _Advanced Hooks_ (`useReducer`). Criteria raised: keeping add / remove / refetch consistent, expressing each item's `idle → loading → success/error`, unit-testing the update logic in isolation.
- **Decision & justification:** `useState` — «знаю, что это такое» (familiar with the hook).
- **Concepts explained:** —
- **TODO:** Before Feature 4, student to explain how add / remove / refetch and per-item status updates stay pure and unit-testable with `useState` (Features 4 and 8).

## 2026-12-11 — Project folder structure

- **Did:** Decision only — no feature code yet.
- **Options considered:** by file type (`components/`, `hooks/`, `api/`, `logic/`, `styles/`) / by feature (`search/`, `saved-locations/`, `error-boundary/`) / flat `src/`. Criteria: how many folders you open to change one feature; where the list-update logic is easiest to find and test in isolation. Reading: React docs — _Thinking in React_, step 1; `docs/TASK.md` → Technical Requirements #3.
- **Decision & justification:** Hybrid — feature folders at the top, file-type subfolders inside each feature. «Нам удобнее делить, и этот функционал относится только к компоненту сохранения локаций.» Student first leaned both ways (by feature vs by type, like their monorepo), then settled on the hybrid.
- **Concepts explained:** —
- **TODO:** Decide where pieces shared across features live (the `SavedLocation` type, the weather API calls, the reusable `useLocalStorage` hook).
- **Skills used:** /options

## 2026-12-11 — Styling approach

- **Did:** Decision only — no feature code yet.
- **Options considered:** plain global CSS file per component / CSS Modules (`*.module.css`, built into Vite) / one global stylesheet. Criteria: what happens when two features use the same class name; where a feature's styles live given the feature-folder structure; how to find a component's styles when something breaks. Reading: Vite docs — _CSS Modules_.
- **Decision & justification:** CSS Modules, kept inside each feature folder. «Нужна уникальность классов — можно не придумывать другие имена и не держать в голове чужие классы.»
- **Concepts explained:** —
- **TODO:** Decide where app-wide base styles go (page background, fonts, resets).

## 2026-12-12 — Where the search input and units state lives

- **Did:** Decision only — no feature code yet.
- **Options considered:** state inside `SearchBar` (reports values up via a callback on submit) / state lifted to `App` (passed down as props with change handlers). Criteria: who needs the values while typing vs on submit; where the code that stores `units` into a `SavedLocation` gets it from; whether `SearchBar` is tested on its own or only through `App`. Reading: React docs — _Sharing State Between Components_; `useState` → controlled inputs (`docs/hooks.md`).
- **Decision & justification:** Lifted to `App`. «Данные должны быть отделены от компонента — для удобства работы функции независимо от данных, лёгкого доступа других компонентов к данным и лёгкости написания тестов.»
- **Concepts explained:** React state lives inside a component, not in a module file — other components get it through props, not imports. Task requires fetching on submit; debouncing while typing is not part of Feature 3.
- **TODO:** Student said `SearchBar` doesn't need separate tests, yet named easier testing as a reason — clarify the test plan for `SearchBar` when reaching Feature 8.

## 2026-12-12 — App placement; Feature 2 started

- **Did:** Student created `src/SearchBar/components/SearchBar.tsx` (first draft: a single uncontrolled input) and trimmed the placeholder text in `App.tsx`.
- **Options considered:** keep `App` as a single file at `src/App.tsx` / move it into an `src/app/` folder with its styles and test. Criteria: is `App` a feature or the glue between features; will it have its own styles and test.
- **Decision & justification:** Declined by student — chose to keep `App` as a single file but gave no reason. Justification still owed.
- **Concepts explained:** `.ts` vs `.tsx` (JSX or not — both are TypeScript). Student classified a pure list-update function as `.tsx` because "it re-renders"; explained that the function only computes new data, and the re-render is React's response to the component calling the state setter — so the function belongs in a `.ts` file and can be tested without rendering.
- **TODO:** Student to restate in their own words the difference between a data-updating function and a re-render.

## 2026-12-12 — SearchBar props and shared types

- **Did:** Student declared `Units`, `Status` and `SavedLocation` (shape from `docs/TASK.md`) in `src/App.tsx`, and wrote `interface SearchBarProps` (`searchValue`, `setSearchValue`, `unitsValue`, `setUnits`) with a destructured, typed props parameter. Type check passes except for unused props (not wired into the JSX yet).
- **Options considered:** For each control: what it displays (value from `App`) and what happens on user action (callback to `App`). Reading: React docs — _Passing Props to a Component_.
- **Decision & justification:** Shared types placed in `App.tsx` — reason not yet given (closes the earlier "where do shared pieces live" TODO provisionally). Justification still owed.
- **Concepts explained:** A component receives one argument, the props object; JSX attributes become its keys. The controlled loop: parent state → prop value → child renders it → user acts → child calls the callback → parent state updates → re-render. Initially the student read the units selector as city suggestions and the button as "show cities" — corrected against Feature 2/3.
- **TODO:** Add the search callback prop; wire `value` / `onChange` on the input and selector; render `SearchBar` from `App` with `useState`. Revisit: `SearchBar` imports a type from `App.tsx` while `App` will import `SearchBar` — is that the intended dependency direction?

## 2026-12-12 — Where types live (revised)

- **Did:** Decision only — types still sit in `App.tsx` until the student moves them.
- **Options considered:** keep in `App.tsx` / one global `src/types/` folder / per feature, with only cross-feature types in a shared place. Criteria: which types more than one feature needs; whether a component's props interface belongs with the component; fit with the feature-folder structure; direction of imports (no cycle `App` ↔ feature).
- **Decision & justification:** Per feature; `SearchBarProps` next to `SearchBar`; a shared types file only for types used in many places. «`src/types` не сочетается с фичами, если только не будет файла с общими типами, которые используются много где.» Supersedes the provisional "types in `App.tsx`" entry above.
- **Concepts explained:** The task's feature list (Features 2–8 in `docs/TASK.md`); `SavedLocation` is one item of the saved list and `status` is that item's own fetch lifecycle (for per-item refetch), not the search status; import cycles and keeping imports pointing one way (`App` → features → shared).
- **Follow-up decision:** `Units` → shared types file («его используют и сохранённые локации, и отображение результатов поиска»); `SavedLocation` → the saved-locations feature's types.
- **Follow-up decision:** `Status` → shared types file («статус может быть и у поиска»). Student created `src/types/types.ts` (`Units`, `Status`) and `src/SearchBar/types/types.ts` (`SearchBarProps`), and said splitting the types made the project structure clearer.
- **TODO:** Move `SavedLocation` out of `App.tsx` into the saved-locations feature (it currently fails to compile there without imports).

## 2026-12-12 — Controlled city input wired to App

- **Did:** Student made the city `<input>` controlled (`value={searchValue}`, `onChange` → `setSearchValue(event.target.value)`), added `useState("")` for the city and `useState<Units>("metric")` for units in `App`, and rendered `<SearchBar>` with all four props. `pnpm build` and `pnpm test` pass; the field types correctly in the browser.
- **Options considered:** — (implements the logged "state lifted to `App`" decision).
- **Decision & justification:** — (no new decision; follows earlier entries).
- **Concepts explained:** Component props vs fixed HTML attributes — a component plugs its own props into standard ones (`value`, `onChange`, `onSubmit`). `event.target.value` is always a string. `useState` returns a `[value, setter]` pair that the destructuring line itself declares; a type such as `SearchBarProps` is only a description, not a place to store values. TypeScript infers `string` from `useState("metric")`, so the generic `useState<Units>` is needed. Reading TS errors by (line, column). Student correctly predicted that `value` without `onChange` freezes the field.
- **TODO:** `pnpm lint` fails — the empty `<button>` has no text label (`jsx-a11y/control-has-associated-label`); the input still has no `<label>`. Run `pnpm format:fix`. Next: units `<select>`, then the search callback with `<form onSubmit>`. `SavedLocation` is commented out in `App.tsx`, still to move.

## 2026-12-12 — Narrowing the units `<select>` value to `Units`

- **Did:** Decision only — `<select>` not written yet.
- **Options considered:** type assertion (`value as Units`; the `<Units>value` form doesn't work in `.tsx`) / runtime type guard (a function with a type predicate). Criteria: what happens if the value is not a valid unit and who notices; whether TypeScript checks anything; other places a string must become `Units` (Feature 5, `localStorage`); amount of code vs benefit. Reading: TypeScript handbook — _Type Assertions_, _Using type predicates_.
- **Decision & justification:** Type assertion for the `<select>`. «Проверка тайпгардом — больше кода, и в выборе единиц она не то чтобы оправдана: там всего две опции, и выбрать другое пользователю нельзя.» Student understands an assertion is taken on trust («никто не заметит»), and that a guard does check the value at runtime.
- **Concepts explained:** An assertion changes only what the compiler believes; a type guard runs at runtime and narrows the type.
- **TODO:** Revisit a type guard for data read from `localStorage` (Feature 5) — student agreed it would be useful there.

## 2026-12-12 — Units selector and accessible labels

- **Did:** Student added the controlled units `<select>` (`value={unitsValue}`, `onChange` → `setUnits(event.target.value as Units)`) with `metric` / `imperial` options, gave the button text, and added `<label htmlFor>` + `id` for both the city input and the selector. `pnpm lint`, `pnpm format`, `pnpm build` and `pnpm test` all pass.
- **Options considered:** — (implements the logged type-assertion decision).
- **Decision & justification:** — (no new decision).
- **Concepts explained:** An `<option>`'s `value` is what the code receives; the text between its tags is what the user sees. Only `<option>` / `<optgroup>` may be children of `<select>`, so a `<label>` goes beside the control and is linked through `htmlFor` / `id`. A label needs visible text.
- **TODO:** Wrap the controls in a `<form>` with an `onSubmit` handler, add the search callback prop, and prevent the default page reload. Hard-coded `id`s would clash if `SearchBar` were rendered twice — note for later.

## 2026-12-12 — Search callback signature

- **Did:** Decision only — `onSearch` not written yet.
- **Options considered:** `onSearch: () => void` (`App` reads `city` / `units` from its own state) / `onSearch` with arguments (`SearchBar` passes the values). Criteria: whether `SearchBar` holds anything `App` doesn't; where input is prepared before searching (e.g. `trim`) — in the search component or where the request is made; what a `SearchBar` test asserts after a click.
- **Decision & justification:** With arguments; `trim` done inside `SearchBar`. «Чтобы отделить логику поиска от логики приложения, чтобы поиск был целиком в компоненте и можно было написать тест для самого SearchBar.» The first reason given («данные мы храним в App») argued for the other option; student rebuilt the reasoning step by step and arrived at this one.
- **Concepts explained:** `onChange` fires on every keystroke and updates state; `onSearch` fires once, on form submit, and only signals `App` to start the search. Types describe shape and store nothing — the current values live in `useState` inside `App`.
- **Follow-up decision:** `onSearch` receives both the trimmed city and `units` — «чтобы было понятно, в каком измерении нужна температура города; мы их не меняем, но для результата это важно». The callback returns `void`: results flow back through `App` state, not through the callback's return value.
- **TODO:** Implement: add `onSearch` to `SearchBarProps`, wrap the controls in `<form onSubmit>`, call `preventDefault()`, trim, call `onSearch`; in `App`, log the received values for now. Decide what happens on an empty city.

## 2026-12-13 — Search form submit wired to `App`

- **Did:** Student wrapped the controls in `<form onSubmit>`; `handleSubmit(event)` calls `preventDefault()`, puts the trimmed city in a new `const trimmedSearch`, and calls `onSearch(trimmedSearch, unitsValue)`. In `App`, `handleSearch(city, units)` logs the values and is passed as `onSearch={handleSearch}`. `pnpm build` and `pnpm test` pass.
- **Options considered:** — (implements the logged "search callback signature" decision).
- **Decision & justification:** — (no new decision). Student first tried `.trim()` in `onChange`, then worked out themself that it runs on every keystroke and deletes the space being typed (`New York` becomes impossible), so trimming belongs at submit time.
- **Concepts explained:** A native `<form>` submits on a button click or Enter, and by default reloads the page, which wipes React state. React calls the function placed in `onSubmit` and passes it an event; `event.preventDefault()` cancels the reload. Pass a function vs call it. Strings are immutable: `trim()` returns a new string, so a discarded result does nothing, and reassigning a prop only rebinds a local name. Use a new `const` instead. Student explained back: «отправка формы вызывает handleSubmit; метод нужен, чтобы прекратить базовое действие — перезагрузку, при которой сбрасываются компоненты» (the "handleSubmit calls onSubmit" direction was corrected).
- **TODO:** `pnpm format` fails on 3 files — run `pnpm format:fix`. Lint warning `consistent-function-scoping` on `handleSearch` (captures nothing from `App` yet). Parameters of `handleSearch` are named `onSearch` / `onUnit` — rename to value names. Behaviour for an empty city still undecided. `SavedLocation` still commented out in `App.tsx`.

## 2026-12-13 — Why event handlers live inside `App` (scope)

- **Did:** No code — concept step before Feature 3.
- **Options considered:** — (the lint warning `consistent-function-scoping` on `handleSearch` raised the question).
- **Decision & justification:** — (no design decision). Student mapped the scope example to the app: «kitchen — это функция App, fridge — это setCity (сеттеры), cookInside — это handleSearch»; the warning appears «потому что мы никак не работаем внутри функции с setCity» — it disappears once `handleSearch` uses a setter.
- **Concepts explained:** A request takes time; its result is written into state and the component renders whatever state holds (`idle → loading → success/error`). "What" goes into state (data from the resolved promise) vs "how" (by calling the setter from `useState`). Scope: a `const` declared inside a function is visible only there and in nested functions, so a handler that calls `App`'s setters must be declared inside `App`. Shadowing vs hoisting; `onSearch` in JSX is a prop key, not a variable of `App`; `on…` names signal callbacks, not values. Task requires weather requests to run through `useEffect` (F6).
- **TODO:** Rename `handleSearch` parameters; `pnpm format:fix`; commit. Student to describe in their own words the path from "pressed Search" to "saw the temperature" before F3 decisions. Reading: react.dev _Synchronizing with Effects_ (incl. _Fetching data_).

## 2026-12-13 — Lint warning on `handleSearch` (`consistent-function-scoping`)

- **Did:** Student renamed `handleSearch` parameters to value names (`searchValue`, `unitValue`), grouped hooks before the handler, ran `pnpm format:fix`. `pnpm build` and `pnpm format` pass; `pnpm lint` passes with one warning.
- **Options considered:** move `handleSearch` outside `App` now and back in F3 / keep it inside until F3, where it will call a setter and the warning disappears. Criteria: whether every commit must be fully lint-clean; extra back-and-forth edits; what a reviewer sees in the commit history.
- **Decision & justification:** Keep it inside `App` until F3. Declined by student — chose this option but gave no reason yet. Justification still owed.
- **Concepts explained:** A lint warning does not block the commit, unlike an error.
- **TODO:** Warning must be gone once F3 wires a setter into `handleSearch`.

## 2026-12-13 — Feature 3 model: search flow, when units apply, empty-city check

- **Did:** No code — student described the path from Search to temperature: geocoding request (city name → coordinates) → forecast request (coordinates + units → weather); request lifecycle `idle → loading → success/error`; the effect must be triggered by submitting the search, not by typing (`city` changes on every keystroke).
- **Options considered:** (a) When units apply — immediately on selector change / only on Search. Reading: `docs/TASK.md` Feature 2 («the chosen units apply to this search») and the `SavedLocation.units` comment («chosen at search time»). (b) Where to reject an empty city — `required` attribute on `<input>` / check in `SearchBar`'s submit handler / check in `App`'s `handleSearch`. Criteria: whitespace-only input; which component renders the message and how much must be passed between components; consistency with the earlier "search logic lives in `SearchBar`" decision. Reading: MDN — `required`.
- **Decision & justification:** (a) Units apply only on Search — «по факту это поиск, а не отдельная кнопка отображения». The state that triggers the effect holds the submitted city + units. (b) Check in `SearchBar`'s submit handler, right after `trim` — «так можем после трима проверить сразу, и наружу такой запрос не пойдёт». Geocoding returns a list: take the most populated result (justification still owed).
- **Concepts explained:** An effect runs after render, on mount and whenever a dependency changes; cleanup runs before each re-run and on unmount — this is how a stale response (search «Minsk», then «Paris») gets ignored. An effect can't listen to clicks, only to changes in state/props, so submit must change some state. The response exists only while the effect's code runs — to show temperature or an error it must be stored in state (status + weather data + error text). Dependencies are compared with `Object.is`: equal strings don't re-run an effect, a new object does. `Status` is fixed by the task's `SavedLocation` shape.
- **TODO:** Decide how "city not found" is reported without changing `Status`. Decide the shape of the submitted-search state (affects whether repeating the same search refetches). `SearchBar` needs to show the validation message itself.

## 2026-12-13 — Reporting "city not found"

- **Did:** Decision only.
- **Options considered:** A — `status: 'error'` + human-readable message in state / B — `status: 'success'` with no data, UI shows "nothing found". Criteria: did the request succeed from the user's point of view; what code rendering a `success` result can rely on; F3's "clear, human-readable error message". `Status` can't gain a new value (fixed by `SavedLocation`). Reading: react.dev (ru) — _Условный рендеринг_.
- **Decision & justification:** A — «логичнее обрабатывать как ошибку, потому что результата нет».
- **Concepts explained:** Errors are shown through state + conditional rendering (`{message && <p role="alert">…</p>}`), not `alert()`; `role="alert"` is announced by screen readers and is queryable in tests. An empty city is a separate case — caught in `SearchBar` before any request.
- **TODO:** Shape of the submitted-search state; justification for picking the most populated geocoding result.

## 2026-12-13 — Submitted-search state and repeat searches

- **Did:** Decision only.
- **Options considered:** one object `{ city, units }` (a new object on every Search → the effect re-runs even for an identical search) / two separate primitive values (an identical search changes nothing → no re-run). Criteria: freshness vs duplicate requests (F6 «no duplicate requests»); how many dependencies the effect has and how readable/testable that is. Reading: react.dev (ru) — _Эффекты для синхронизации → Шаг 2: Укажите зависимости_.
- **Decision & justification:** Two separate values; the effect depends on the submitted city + units. A repeated identical search is a duplicate and does not refetch — «человек не должен сидеть на сайте и долго ждать обновления температуры без перезагрузки; повторный запрос — это дубль». Most populated geocoding result — «люди будут искать самый населённый город с таким названием, и для такого простого проекта этого хватит» (closes the earlier TODO).
- **Concepts explained:** `city` (draft, changes per keystroke) vs submitted search (changes only on Search) — the effect watches only the latter. `Object.is`: equal strings → no change; a new object → change. Before the first search nothing is submitted — the effect must skip that case.
- **TODO:** Next decisions inside F3: shape of the search-result state (status / weather / error), where the fetch code lives, how cleanup ignores or aborts a stale response.

## 2026-12-14 — Plan before the deadline; hosting

- **Did:** Committed and pushed the F3 decision log. Re-planned the remaining ~2 hours before the deadline: deploy first (−20 if missing), then `SearchBar` tests and/or Error Boundary, then a PR with the live link; F3–F6 move to after the deadline. Course staff announced in chat that the coverage penalty is dropped, while F8 still gives 20 points; upstream commit `0e5555b` makes coverage count untested files (current statements: 41.66%).
- **Options considered:** GitHub Pages / Netlify / Vercel. Criteria: account needed, `base` change in `vite.config.ts`, how the site updates after a push, prior experience.
- **Decision & justification:** GitHub Pages — «легко разместить, и я делал раньше на курсе именно так» (reason given later on 2026-12-14).
- **Concepts explained:** —
- **TODO:** Pick the Pages publishing method; set `base`; add the live link to the PR description.

## 2026-12-14 — GitHub Pages publishing method

- **Did:** Student added `base: '/react-setup/'` to `defineConfig` in `vite.config.ts`, installed `gh-pages`, wrote the script `"deploy": "pnpm build && gh-pages -d dist"` and ran `pnpm run deploy`. Pages serves the `gh-pages` branch; live at https://ugorphpgo.github.io/react-setup/ (page and JS bundle return 200).
- **Options considered:** A — the `gh-pages` package (build locally, push `dist` to a `gh-pages` branch, Pages serves that branch) / B — a GitHub Actions workflow (build and deploy on GitHub after each push). Criteria: setup time before the deadline; manual vs automatic updates; which branch deploys (the `github-pages` environment allows only `main` by default, the student is on a feature branch). Reading: Vite docs — _Deploying a Static Site → GitHub Pages_.
- **Decision & justification:** A (`gh-pages` package) — «способ A понятен и прост» (reason given after the deploy).
- **Concepts explained:** The site is served from the `/react-setup/` subfolder, so without `base` the built HTML asks for `/assets/...` in the root and gets 404 (blank page). `pnpm deploy` is a built-in pnpm command, so a custom script has to be run as `pnpm run deploy`.
- **Explain-back:** Asked what breaks without `base`, the student answered «без base не понимал бы, где брать то, что деплоить». Partly off: which folder gets published is set by `-d dist`. `base` only changes the asset paths written into the built `index.html` (`/react-setup/assets/...` instead of `/assets/...`).
- **TODO:** Commit and push the deploy setup; put the live link in the PR description.

## 2026-12-15 — Submitted-search state: wiring `handleSearch`

- **Did:** In progress. Student renamed `handleSearch`'s parameters (`search`, `units`) so they no longer shadow the `city` state, and started adding two state values for the submitted search.
- **Options considered:** Initial value for the submitted city: `null` / empty string. Criteria: the type TypeScript infers from the initial value; how the effect detects "nothing submitted yet". `SavedLocation`: delete until F4 / move to `src/types/types.ts` (commented-out code isn't allowed in the PR).
- **Decision & justification:** Empty string — «предпочтительнее, потому что это строка». The effect skips the fetch when the submitted city's length is 0. Keep `SavedLocation` — «понадобится для фичи savedLocations». `handleSearch` only writes the submitted values; the fetch lives in the effect — «если отправленное состояние остаётся таким же, повторного запроса не будет: нет изменения — нет сайд-эффекта».
- **Concepts explained:** `useState(null)` makes TypeScript infer the type `null`, so setting a string later is a type error. `''` can only mean "nothing submitted", because `SearchBar` blocks an empty city before submit. An empty string is falsy, so `!value` works too. Flow: click → `handleSearch` sets the submitted state → re-render → the effect sees changed dependencies → fetch → result into state → render. An event handler's return value is never read, because React calls the handler, so a result has to go into state.
- **TODO:** Fix the initial value and names (`sended`/`seted` → proper English, camelCase setters); call both setters in `handleSearch`; move `SavedLocation` to `src/types/types.ts`; then add an effect stub and predict when it runs.

## 2026-12-16 — Effect stub for the submitted search

- **Did:** `handleSearch` now calls `setSentCity` and `setSentTempUnit` (no more `console.log`). Added a `useEffect` that returns early while `sentCity` is empty and otherwise logs the submitted city and units, with `[sentCity, sentTempUnit]` as dependencies. `SavedLocation` moved, uncommented, to `src/types/types.ts`; the inline comments there were removed after a lint warning. `sentTempUnit` renamed from `SentTempUnit` (capitalised names read as components or types).
- **Options considered:** — (implements the decisions logged on 2026-12-13 and 2026-12-15).
- **Decision & justification:** — (no new decision). The student predicted when the effect fires before running it, all six cases correctly: no log on first load (the city is empty); log on the first Search; no log on an identical repeat Search («sentCity и unit не поменяются»); no log when the units are switched without Search; log after Search with new units; no log for `Minsk ` with a trailing space, because the trim in `SearchBar` makes the submitted value identical.
- **Concepts explained:** Unused state is a TypeScript and lint **error** (TS6133, `no-unused-vars`), not a warning, so it blocks the build and commits until something reads it. `useEffect(fn, deps)` re-runs only when a dependency changes by `Object.is`.
- **TODO:** Check the predictions in `pnpm dev`; run `pnpm format:fix`; commit. Next decision: the shape of the search-result state (status / weather / error message), then where the fetch code lives and how the cleanup ignores or aborts a stale response.

## 2026-12-16 — Shape of the search-result state

- **Did:** Decision only.
- **Options considered:** A — several separate `useState` values (status, weather, error message) / B — one `useState` holding an object with all of them. Criteria: can the UI end up in an impossible state (e.g. loading and error at once, or an old forecast shown next to a new error); how many setters each transition (start, success, error) needs; how close it is to `SavedLocation`, where `status`, `weather` and `error` already live together. Reading: react.dev (ru) — _Выбор структуры состояния_ (group related state, avoid contradictions).
- **Decision & justification:** B — «чтобы в одном месте контролировать и удобно работать с состоянием, потому что по факту это единое целое; несколько отдельных труднее регулировать и менять синхронно».
- **Concepts explained:** With separate values every transition must remember to update all of them, and forgetting one (e.g. not clearing the old weather on error) leaves a contradictory UI. One object is replaced whole in a single `set…` call per transition. That doesn't make contradictions impossible by itself: the object's shape and the code that builds it still decide that.
- **TODO:** Define the result type (fields, which are optional) and its initial "nothing searched yet" value.

## 2026-12-16 — `SearchResult` type

- **Did:** Added `SearchResult` to `src/types/types.ts`: `status` and `units` are required; `name`, `latitude`, `longitude`, `weather` and `error` are optional. The first draft (`searchResult`) copied `SavedLocation` and added `id` and `saved: boolean`. After review the student renamed it to PascalCase, made the location fields optional, and removed `id` and `saved`.
- **Options considered:** Which fields are required: try writing the "nothing searched yet" value; in `idle`, `loading` and "city not found" there is no name or coordinates. Whether a search result needs `id` (it identifies items in a list, and there is only one current result). Whether to store `saved` (it can be derived from the saved list; storing it twice means two sources of truth). Reading: react.dev (ru) — _Выбор структуры состояния_ (avoid duplication).
- **Decision & justification:** Location fields optional, so every status can be expressed. No `id` — «id не нужно для сохраненного результата» (the student clarified they meant the search result: there is only one, so there is nothing to tell apart). No `saved` — «чтобы этот список был только в saved списке, чтобы не было дублирования состояний».
- **Concepts explained:** Type names are PascalCase. Required fields must have a value in every state, including the initial one. Derived data shouldn't be stored separately. `SearchResult` and `SavedLocation` repeat some fields; TS can build one type from another if that becomes a problem.
- **TODO:** Add `useState<SearchResult>` with an initial "nothing searched" value and use it right away in a results area (closes F2's "results area"); decide whether that area is its own component.

## 2026-12-16 — Where the results area lives

- **Did:** Decision only.
- **Options considered:** A — markup directly in `App` under `SearchBar` / B — a separate component that receives `result` through props and picks what to show by `status`. Criteria: how much markup is coming (loading, error, temperature, the F4 "save" button); how easy it is to test "status error → error text shown" apart from the effect and fetching (F8); the decomposition example in `docs/TASK.md` (technical requirement 3). Reading: react.dev (ru) — _Ваш первый компонент_, _Передача пропсов компоненту_.
- **Decision & justification:** B — «если у SearchBar отдельный компонент, то и у результата тоже».
- **Concepts explained:** —
- **TODO:** `useState<SearchResult>` in `App` with the "nothing searched" value; the results component shows a hint for `idle`.

## 2026-12-17 — Where the fetch code lives; stale-response cleanup

- **Did:** Decisions only. The student is short on time (the next task's deadline is close) and asked to take the shortest path to a working weather fetch.
- **Options considered:** Fetch code: A — inline in `App`'s effect / B — a separate function in its own module, called by the effect. Criteria: how big `App` gets; how tests mock the network (F8); reuse for the per-item refetch (F4). Cleanup: A — an `ignore` flag set in cleanup (the response is dropped) / B — `AbortController` (the request itself is cancelled). Criteria: whether the real download is cancelled or only the state write; that an aborted fetch rejects with `AbortError`, which must not be shown to the user. Reading: `docs/hooks.md` → _Basic Hooks_ (`useEffect`); react.dev (ru) — _Синхронизация с эффектами → Получение данных_.
- **Decision & justification:** Fetch code inline in the effect — «проект не разрастётся». Cleanup: `AbortController` — Declined by student: chose it but gave no reason. Justification still owed.
- **Concepts explained:** Open-Meteo geocoding returns no `results` field at all when a city isn't found; the forecast defaults to Celsius, and `temperature_unit=fahrenheit` switches it.
- **TODO:** Write `WeatherCard` (based on `SearchBar`'s structure); write the effect: loading → geocoding (most populated result) → forecast → success / error; abort in cleanup; ignore `AbortError`.

## 2026-12-17 — Where `loading` is set (lint `set-state-in-effect`)

- **Did:** `WeatherCard` added (`WeatherCardProps { cardInfo: SearchResult }`; a `section` with one block per status: hint, "Loading…", error with `role="alert"`, name + temperature with °C/°F from `units`), rendered under `SearchBar`. First pass of the geocoding effect: `AbortController`, `signal`, `response.ok` check, `AbortError` ignored in `catch`, `controller.abort()` in cleanup, city wrapped in `encodeURIComponent`. Oxlint then flagged `setSearchResult({ status: 'loading' })` called directly in the effect body.
- **Options considered:** A — set `loading` in `handleSearch` (the event), plus a check that skips an identical search, otherwise the card would stay on "Loading…" because the effect doesn't re-run / B — set `loading` as the first line inside the async function the effect starts. Criteria: what happens on an identical repeat search; where a reader looks for "where does loading come from"; B keeps the behaviour and only moves the call out of the effect body. Reading: react.dev (ru) — _Возможно, вам не нужен эффект_.
- **Decision & justification:** B — «короткое, элегантное и простое решение».
- **Concepts explained:** JSX `return` needs one parent element; `{…}` expressions only live inside JSX and aren't separated by `;`. React can't render an object (`weather`), only a field of it, and `?.` reads a field of an optional object. Ternary in JSX for °C/°F. `fetch` doesn't reject on 404/500, so `response.ok` is checked by hand. An API response needs its own interface (geocoding: `results?` array of cities), separate from the app's state type. An "extra dependency" warning means the effect lists a value it doesn't read.
- **TODO:** Move the city and response interfaces to `types.ts`; "City not found" when `results` is missing or empty; pick the most populated city; use `sentTempUnit` instead of `'metric'`; then the forecast request and `success`.

## 2026-12-18 — Feature 3: geocoding + forecast in the effect

- **Did:** The effect in `App` now: sets `loading` (inside the async function, per the 2026-12-17 decision); fetches Open-Meteo geocoding with `encodeURIComponent(sentCity)`; shows "City not found" when `results` is missing or empty; picks the most populated city with a `for…of` loop (`population ?? 0`); fetches the forecast by that city's coordinates, adding `&temperature_unit=fahrenheit` only for `imperial`; writes one `success` object (name, coordinates, `units: sentTempUnit`, `weather: { tempC, code, fetchedAt }`). Both requests use the same `AbortController` signal; `AbortError` is ignored and any other failure shows "Could not load the city". Added `City`, `SearchResponse` (`results?: City[]`) and `ForecastResponse` types. Checked in the browser by the student: metric, imperial and an unknown city.
- **Options considered:** — (implements decisions logged 2026-12-13 to 2026-12-17).
- **Decision & justification:** — (no new decision).
- **Concepts explained:** An API response needs its own interface, separate from the app's state type. Finding a maximum with a loop. Any expression, including a ternary, can sit inside `${…}` in a template string. The first version put `&temperature_unit=` both outside and inside the ternary; for `metric` that sent an empty value and the API answered 400. `setCity` (the input's text) is not the result setter.
- **TODO:** Commit and push (`6d37409` is still unpushed). Still owed: a one-line reason for `AbortController`. Next: F7 Error Boundary, F8 tests, F4/F5 saved list + `useLocalStorage`; `App` is over the `max-lines-per-function` limit (warning only). Redeploy with `pnpm run deploy`.
