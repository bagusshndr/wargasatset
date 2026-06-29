# Frontend Requirement

## 1. Tujuan

Frontend dibuat sebagai aplikasi React untuk kebutuhan backoffice/admin. Struktur internal mengikuti pola repo referensi `ems-pwh-backoffice-react`, tetapi disesuaikan dengan backend baru yang hanya memiliki satu API deployment.

Target utama:

- React app modular dan mudah dikembangkan.
- UI layer dipisah dari service/API client.
- Business orchestration ringan ditempatkan di engine/hook, bukan langsung di component besar.
- Authentication menggunakan login biasa dengan JWT, bukan MSAL.
- Semua API request mengarah ke satu `BaseAPIUrl`.
- Struktur tetap cocok untuk dashboard, master data, report, form, modal, dan datatable.

## 2. Ringkasan Struktur Repo Referensi

Repo referensi menggunakan Vite + React + TypeScript dengan struktur utama:

```text
src/
  app/
  configs/
  constants/
  engines/
  lib-extension/
  models/
  services/
  tests/
  types/
```

Pembagian tanggung jawab:

```text
src/app         = UI application layer
src/services    = API client dan service logic
src/engines     = facade/orchestration logic di atas services
src/models      = model data, form model, response model
src/configs     = environment config
src/constants   = constant reusable
src/tests       = unit, integration, dan e2e test support
src/types       = shared TypeScript types
```

Alur umum:

```text
Page component
  -> layout/component/hook
  -> LogicContext
  -> engine/service
  -> HttpService
  -> Backend API
```

## 3. Tech Stack

Disarankan menggunakan:

- TypeScript
- React
- Vite
- React Router
- TailwindCSS
- daisyUI
- MUI Data Grid untuk datatable
- Axios atau Fetch wrapper untuk HTTP client
- SweetAlert2 atau shared notification component
- Vitest untuk unit test
- Playwright untuk end-to-end test
- ESLint + Prettier

Opsional:

- Awilix untuk dependency injection container
- Tiptap jika aplikasi membutuhkan rich text editor
- BrowserStack jika perlu cross-browser test

## 4. Struktur Folder Target

Struktur yang disarankan:

```text
src/
  app/
    components/
    contexts/
    contexts/providers/
    css/
    hooks/
    layouts/
    pages/
    routes/
    main.tsx
    App.tsx

  configs/
    env/
      dev.ts
      prod.ts
      types.ts
    env-config.ts

  constants/

  engines/
    interfaces/
    __tests__/

  models/

  services/
    interfaces/
    __tests__/

  tests/
    core/
    e2e/
    fixtures/
    integration/

  types/

  container.ts
```

## 5. Application Layer

Folder:

```text
src/app
```

Tanggung jawab:

- Render aplikasi React.
- Register router.
- Register provider global.
- Menyimpan page, layout, component, context, hook, dan CSS.

Struktur:

```text
src/app/
  App.tsx
  main.tsx
  components/
  contexts/
  hooks/
  layouts/
  pages/
  routes/
  css/
```

`App.tsx` bertanggung jawab menyusun provider utama:

```text
BrowserRouter
  -> LogicProvider
  -> AuthProvider
  -> SharedStateProvider
  -> AppRoutes
```

Catatan:

- Repo referensi memakai `MsalProvider`, tetapi aplikasi baru tidak perlu MSAL.
- Aplikasi baru menggunakan `AuthProvider` berbasis JWT/local credential login.

## 6. Routing

Folder:

```text
src/app/routes
```

Struktur:

```text
src/app/routes/
  index.tsx
  RouteConstant.tsx
  PrivateRoute.tsx
  GuestRoute.tsx
```

Requirement:

- `index.tsx` menjadi entry routing.
- `RouteConstant.tsx` menyimpan daftar menu dan route private.
- `PrivateRoute.tsx` melindungi halaman yang butuh login.
- `GuestRoute.tsx` melindungi halaman login agar user yang sudah login diarahkan ke dashboard.
- Route private harus dibungkus layout utama.
- Route yang tidak ditemukan diarahkan ke page not found atau login.

Contoh route:

```text
/login
/main
/users
/projects
/reports
/settings
```

## 7. Pages

Folder:

```text
src/app/pages
```

Requirement:

- Setiap screen utama dibuat sebagai page component.
- Page tidak boleh berisi logic HTTP detail.
- Page memanggil service/engine melalui `LogicContext`.
- Page boleh menyusun layout, reusable component, dan hook.

Contoh:

```text
DashboardPage.tsx
LoginPage.tsx
UserPage.tsx
ProjectPage.tsx
ReportPage.tsx
```

Pattern page:

```text
Page
  -> ambil service/engine dari LogicContext
  -> simpan form/filter state lokal
  -> render layout
  -> render reusable components
```

## 8. Components

Folder:

```text
src/app/components
```

Komponen reusable:

```text
AppInput.tsx
AppSelect.tsx
AppDatatable.tsx
AppModal.tsx
AppModalForm.tsx
AppFormGroup.tsx
ValidationErrors.tsx
InfoMessages.tsx
```

Requirement:

- Component harus reusable dan tidak terikat ke satu domain jika bisa.
- Component form harus mendukung controlled state.
- Component table harus mendukung loading, pagination, row selection, dan server-side pagination jika dibutuhkan.
- Modal form harus reusable untuk create/edit flow.
- Component tidak boleh memanggil endpoint API langsung.

## 9. Layouts

Folder:

```text
src/app/layouts
```

Layout yang disarankan:

```text
MainLayout.tsx
ConfigLayout.tsx
ReportLayout.tsx
```

Requirement:

- `MainLayout` berisi sidebar, navbar, logout, dan content area.
- `ConfigLayout` digunakan untuk halaman master data CRUD.
- `ReportLayout` digunakan untuk halaman report dengan filter, datatable, export, import, dan detail.
- Layout boleh mengatur flow UI umum, tetapi API detail tetap melalui service.

## 10. Hooks

Folder:

```text
src/app/hooks
```

Contoh hook:

```text
useAccessControl.ts
useFormValidation.ts
useMenuBuilder.ts
useSharedState.ts
useBrandSwitcher.ts
```

Requirement:

- Hook digunakan untuk logic UI yang reusable.
- Hook boleh membaca context.
- Hook tidak boleh menjadi service API utama.
- Hook access control harus membaca role/permission dari auth state.

## 11. Context dan Provider

Folder:

```text
src/app/contexts
src/app/contexts/providers
```

Context utama:

```text
AuthContext.tsx
LogicContext.ts
SharedStateContext.tsx
```

Provider utama:

```text
AuthProvider.tsx
LogicProvider.tsx
SharedStateProvider.tsx
```

Requirement:

- `LogicContext` menyediakan service dan engine dari DI container.
- `AuthContext` menyimpan state login, user, role, permission, dan menu.
- `SharedStateContext` menyimpan state global ringan seperti selected brand atau app setting.
- Jangan gunakan context untuk semua local state; gunakan local state di page/component jika hanya dipakai lokal.

## 12. Dependency Injection Container

Folder/file:

```text
src/container.ts
```

Repo referensi menggunakan Awilix untuk mendaftarkan service dan engine sebagai singleton.

Requirement:

- Semua service dan engine diregister di `container.ts`.
- Component mengambil dependency melalui `LogicContext`, bukan membuat instance service sendiri.
- Interface service/engine tetap dipakai untuk typing.

Contoh:

```ts
export interface ServiceCollection {
  authService: IAuthService;
  httpService: IHttpService;
  userService: IUserService;
  authEngine: IAuthEngine;
}
```

## 13. Services

Folder:

```text
src/services
src/services/interfaces
```

Tanggung jawab:

- Menjadi API client per domain.
- Memanggil `HttpService`.
- Mengembalikan `BaseResponse`.
- Tidak mengakses React state langsung.
- Tidak mengakses component, hook, atau layout.

Contoh struktur:

```text
src/services/
  HttpService.ts
  AuthService.ts
  UserService.ts
  ProjectService.ts
  ReportService.ts
  interfaces/
    IHttpService.ts
    IAuthService.ts
    IUserService.ts
    IProjectService.ts
```

Contoh service method:

```ts
getAll(): Promise<BaseResponse> {
  return this._httpService.sendAPIRequest(
    envConfig.BaseAPIUrl + "/api/v1/projects",
    "GET",
  );
}
```

## 14. Engines

Folder:

```text
src/engines
src/engines/interfaces
```

Tanggung jawab:

- Menjadi facade/orchestrator untuk logic yang memakai beberapa service.
- Menghindari page component terlalu besar.
- Cocok untuk auth flow, menu building, timezone, report orchestration, atau workflow multi-step.

Requirement:

- Engine boleh memanggil beberapa service.
- Service tidak boleh memanggil engine.
- Engine harus punya interface jika dipakai melalui container.

## 15. Models

Folder:

```text
src/models
```

Requirement:

- Model digunakan untuk form data, response data, option model, auth model, dan table model.
- Model boleh berupa class atau TypeScript type/interface.
- Model response dasar harus konsisten dengan backend.

Response standar:

```ts
export class BaseResponse<T = unknown> {
  data: T | null;
  isSuccess: boolean;
  message: string | null;
}
```

## 16. HTTP Client

File:

```text
src/services/HttpService.ts
```

Requirement:

- Semua API request melewati `HttpService`.
- `HttpService` otomatis menambahkan `Authorization: Bearer <accessToken>` untuk endpoint private.
- `HttpService` menangani JSON body, FormData, error response, dan loading behavior jika diperlukan.
- Jika access token expired, gunakan refresh token flow jika tersedia.
- Jika refresh token gagal, lakukan logout dan redirect ke `/login`.
- Jangan panggil `fetch`/`axios` langsung dari page/component.

Header minimum:

```text
Authorization: Bearer <accessToken>
Content-Type: application/json
```

Jika aplikasi tetap membutuhkan brand switching:

```text
brand: <brandCode>
```

## 17. Authentication

Authentication aplikasi baru menggunakan login biasa, bukan MSAL.

Endpoint backend yang digunakan:

```text
POST /api/v1/auth/login
POST /api/v1/auth/refresh
POST /api/v1/auth/logout
GET  /api/v1/auth/me
```

Requirement frontend:

- Login page menerima email/username dan password.
- Setelah login sukses, simpan access token dan user profile.
- Refresh token dapat disimpan sesuai strategi keamanan aplikasi.
- Private route hanya bisa diakses jika user authenticated.
- Guest route `/login` harus redirect ke `/main` jika user sudah login.
- Logout harus menghapus token, user state, dan redirect ke `/login`.
- Auth state harus direstore saat aplikasi reload melalui token/me endpoint.

Storage policy:

- Access token boleh disimpan di memory state jika refresh token tersedia via httpOnly cookie.
- Jika backend belum memakai httpOnly cookie, token dapat disimpan sementara di `sessionStorage` dengan catatan risiko XSS harus dipahami.
- Jangan simpan password atau data sensitif di local/session storage.

## 18. Access Control

Access control berada di:

```text
src/app/hooks/useAccessControl.ts
src/app/hooks/useRoleMapping.ts
src/app/hooks/useMenuBuilder.ts
```

Requirement:

- Menu private dibentuk berdasarkan role/permission user.
- Button action seperti create, edit, delete, export, import harus bisa disembunyikan atau disabled berdasarkan permission.
- Route private harus memvalidasi akses route.
- Hardcoded access `true` hanya boleh digunakan saat development awal.

## 19. Environment Config

Folder:

```text
src/configs/env
```

Karena backend baru hanya satu deployable API, env cukup memakai satu base URL.

Contoh:

```ts
export interface EnvConfig {
  BaseAPIUrl: string;
}
```

Development:

```ts
const devConfig: EnvConfig = {
  BaseAPIUrl: "http://127.0.0.1:3000",
};
```

Production:

```ts
const prodConfig: EnvConfig = {
  BaseAPIUrl: "#{BaseAPIUrl}",
};
```

Requirement:

- Jangan pisahkan base URL per domain jika backend hanya satu API.
- Jangan commit secret ke source code.
- Runtime replacement token boleh digunakan untuk pipeline deployment.

## 20. Styling

Repo referensi memakai Tailwind prefix:

```text
tw-
```

dan daisyUI prefix:

```text
ui-
```

Requirement:

- Pertahankan prefix `tw-` untuk Tailwind class.
- Pertahankan prefix `ui-` untuk daisyUI component class.
- Gunakan reusable class di `src/app/css/index.css`.
- Hindari inline style kecuali untuk kasus kecil yang sulit diekspresikan dengan class.
- Layout backoffice harus padat, jelas, dan mudah dipindai.
- Gunakan icon untuk action umum seperti add, edit, delete, refresh, search, export, logout.

## 21. Datatable dan CRUD Pattern

Untuk master data, gunakan pattern:

```text
Page
  -> ConfigLayout
  -> AppDatatable
  -> AppModalForm
  -> DomainService
```

Requirement:

- Create/edit dilakukan melalui modal form.
- Delete harus memiliki confirmation dialog.
- Datatable harus mendukung search/filter.
- Server-side pagination digunakan untuk data besar.
- Local pagination boleh digunakan untuk master data kecil.
- Response error harus ditampilkan ke user.

## 22. Report Pattern

Untuk report, gunakan pattern:

```text
Page
  -> ReportLayout
  -> filter form
  -> generateReport
  -> datatable
  -> export/import/detail action
```

Requirement:

- Filter form harus divalidasi sebelum request.
- Export file harus memakai endpoint backend atau presigned URL jika file besar.
- Import file harus memakai `FormData`.
- Report detail dapat ditampilkan dalam modal.

## 23. Form Validation

Requirement:

- Field required harus divalidasi sebelum submit.
- Validation error ditampilkan dekat form.
- Gunakan reusable `ValidationErrors`.
- Untuk validasi kompleks, gunakan hook seperti `useFormValidation`.
- Backend validation error harus tetap ditampilkan ke user.

## 24. Testing

Testing menggunakan:

```text
Vitest
Playwright
```

Struktur:

```text
src/tests/
  core/
  fixtures/
  integration/
  e2e/

src/services/__tests__/
src/engines/__tests__/
```

Requirement:

- Unit test untuk service penting.
- Unit test untuk engine yang punya branching logic.
- Test fixture dipisah di `src/tests/fixtures`.
- E2E test minimal mencakup login, private route, dan satu flow CRUD utama.
- HTTP request di test harus dimock.

Command:

```bash
npm run test
npm run test:cov
npm run pw
```

## 25. Build dan Deployment

Command:

```bash
npm run dev
npm run build
npm run prod
```

Requirement:

- Build output berada di `dist`.
- App dapat dideploy sebagai static frontend.
- Production config harus bisa diganti dari pipeline/environment.
- Jika frontend di-embed ke host lain, custom element pattern boleh dipertahankan.
- Jika frontend berdiri sendiri, render normal ke root element juga boleh.

## 26. Custom Element Support

Repo referensi mendaftarkan React app sebagai custom element:

```text
ems-react-app
```

Requirement opsional:

- Gunakan custom element jika aplikasi perlu di-embed ke aplikasi host lain.
- Gunakan normal React root jika aplikasi berdiri sendiri.
- Jika custom element dipakai, provider global tetap harus dibungkus di dalam registration function.

## 27. Naming Convention

File naming:

```text
UserService.ts
IUserService.ts
UserModel.ts
UserPage.tsx
AppInput.tsx
useUserFilter.ts
```

Class/interface naming:

```text
UserService
IUserService
UserModel
AuthEngine
IAuthEngine
```

Component naming:

```text
PascalCase
```

Hook naming:

```text
useSomething
```

## 28. Development Rules

Requirement penting:

- Jangan panggil API langsung dari component/page.
- Jangan letakkan business workflow besar di JSX.
- Jangan buat service tanpa interface jika service akan diregister di container.
- Jangan membuat banyak base API URL jika backend hanya satu app.
- Jangan gunakan MSAL/OAuth untuk aplikasi baru ini.
- Jangan simpan password atau secret di frontend storage.
- Jangan duplicate component jika sudah ada reusable component.
- Tambahkan test untuk service/engine yang punya logic penting.

## 29. Minimum Deliverable

Versi awal frontend dianggap siap jika memiliki:

- Vite + React + TypeScript setup.
- `src/app` dengan `App.tsx`, `main.tsx`, routing, layout, page, component.
- `src/services` dengan `HttpService`, `AuthService`, dan minimal satu domain service.
- `src/engines` jika ada orchestration logic.
- `src/models` dengan `BaseResponse`, `AuthModel`, dan domain model awal.
- `src/configs/env` dengan satu `BaseAPIUrl`.
- Login biasa menggunakan endpoint backend.
- JWT private route.
- Dashboard page.
- Minimal satu CRUD page.
- Reusable datatable, modal, input/select, validation message.
- Unit test setup dengan Vitest.
- E2E test setup dengan Playwright.
- Build command berjalan.

## 30. Kesimpulan Arsitektur

Aplikasi frontend baru sebaiknya mengikuti struktur repo referensi dari sisi pemisahan layer:

```text
app        = UI, routing, layout, context, hooks
services   = API client per domain
engines    = orchestration/facade logic
models     = typed data shape
configs    = environment config
tests      = unit/e2e support
```

Penyesuaian utama untuk aplikasi baru:

- Auth diganti dari MSAL menjadi login biasa + JWT.
- Backend URL disederhanakan menjadi satu `BaseAPIUrl`.
- Deployment frontend tetap satu static app.
- Struktur tetap modular agar domain baru bisa ditambahkan tanpa membuat page/service menjadi berantakan.
