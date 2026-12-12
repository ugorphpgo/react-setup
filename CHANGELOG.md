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
