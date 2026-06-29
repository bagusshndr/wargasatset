# Backend API Requirement

## 1. Tujuan

Backend API ini dibuat sebagai satu aplikasi NestJS yang rapi, modular, dan mudah dikembangkan. Struktur internal mengikuti pola repo referensi, tetapi deployment dilakukan hanya melalui satu aplikasi utama.

Perbedaan utama dari repo referensi:

- Repo referensi memiliki banyak aplikasi di `apps/` seperti `project`, `payment`, `user`, dan lainnya.
- Aplikasi baru hanya memiliki satu deployable app, misalnya `apps/api`.
- Domain logic tetap dipisah di `libs/services`.
- Infrastruktur umum tetap dipisah di `libs/core`.

Target struktur:

```text
HTTP request
  -> apps/api/controllers
  -> DTO + validation
  -> domain service interface
  -> libs/services/<domain>/providers
  -> libs/core/database
  -> standardized response
```

## 2. Tech Stack

Backend disarankan menggunakan:

- TypeScript
- NestJS
- Fastify adapter
- Prisma ORM
- Zod untuk request validation
- Vitest untuk unit test
- Swagger/OpenAPI untuk API documentation
- Docker untuk packaging/deployment

Opsional, tergantung kebutuhan aplikasi:

- BullMQ + Redis untuk background job
- S3-compatible storage untuk upload file
- JWT untuk authentication login biasa

## 3. Struktur Folder

Struktur utama:

```text
apps/
  api/
    src/
      main.ts
      app-api.module.ts
      controllers/
      dtos/

libs/
  core/
    src/
      auth/
      common/
      database/
      logger/
      queue/
      storage/

  services/
    src/
      <domain>/
        providers/
        interfaces/
        models/
        params/
        enums/
        mappers/
        queue-handlers/
        providers/engines/

  test/
    src/
```

Contoh jika ada domain `project`, `user`, dan `payment`:

```text
libs/services/src/project/
  providers/
    project.service.ts
    project-stats.service.ts
  interfaces/
    project.interface.ts
    project-stats.interface.ts
  models/
    project.model.ts
  params/
    project.param.ts
  enums/
    project-status.enum.ts
  mappers/
    project.mapper.ts

libs/services/src/user/
  providers/
  interfaces/
  models/
  params/

libs/services/src/payment/
  providers/
  interfaces/
  models/
  params/
```

## 4. Aplikasi Utama

Aplikasi utama berada di:

```text
apps/api
```

Isi minimal:

```text
apps/api/src/
  main.ts
  app-api.module.ts
  controllers/
  dtos/
```

`main.ts` bertanggung jawab untuk:

- bootstrap Nest application
- menggunakan Fastify adapter
- enable CORS
- set global prefix, misalnya `/api`
- enable API versioning
- register Swagger jika dibutuhkan
- listen ke satu port aplikasi

Contoh port lokal:

```text
3000
```

## 5. Module Pattern

Semua controller dan provider diregister di `AppApiModule`.

Contoh konsep:

```ts
@Module({
  imports: [
    CoreModule,
  ],
  controllers: [
    ProjectController,
    UserController,
    PaymentController,
  ],
  providers: [
    {
      provide: IProjectService,
      useClass: ProjectService,
    },
    {
      provide: IUserService,
      useClass: UserService,
    },
    {
      provide: IPaymentService,
      useClass: PaymentService,
    },
  ],
})
export class AppApiModule {}
```

Requirement:

- Controller tidak boleh berisi business logic berat.
- Controller hanya menangani HTTP, auth, validation, mapping request ke param, dan response.
- Business logic harus berada di `libs/services`.
- Shared infrastructure harus berada di `libs/core`.

## 6. Controller Layer

Controller berada di:

```text
apps/api/src/controllers
```

Tanggung jawab controller:

- mendefinisikan endpoint
- membaca query/body/param
- menjalankan validation pipe
- membaca current user jika endpoint butuh auth
- memanggil service via injected interface
- mengembalikan response standar
- logging error bila terjadi exception

Contoh route convention:

```text
GET    /api/v1/projects
GET    /api/v1/projects/:id
POST   /api/v1/projects
PATCH  /api/v1/projects/:id
DELETE /api/v1/projects/:id
```

Naming controller:

```text
project.controller.ts
user.controller.ts
payment.controller.ts
```

## 7. DTO dan Validation

DTO berada di:

```text
apps/api/src/dtos
```

Disarankan dipisah per domain:

```text
apps/api/src/dtos/project/
  create-project.dto.ts
  update-project.dto.ts
  project-list.dto.ts

apps/api/src/dtos/user/
  create-user.dto.ts
  update-user.dto.ts
```

Requirement:

- Gunakan Zod untuk validation schema.
- Gunakan DTO hanya untuk request/response HTTP layer.
- Jangan gunakan DTO sebagai domain model internal.
- Mapping dari DTO ke param service dilakukan di controller.

Contoh:

```ts
export const projectListQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  pageSize: z.coerce.number().int().min(1).max(100).optional().default(20),
  searchText: z.string().optional(),
});
```

## 8. Service Layer

Business logic berada di:

```text
libs/services/src/<domain>/providers
```

Requirement:

- Setiap service utama memiliki interface di folder `interfaces`.
- Interface juga digunakan sebagai dependency injection token.
- Service mengembalikan `ServiceResponse` untuk operasi yang butuh status sukses/gagal.
- Query database dilakukan melalui abstraction dari `libs/core/database`.
- Service boleh memanggil service domain lain jika dibutuhkan, tetapi tetap melalui interface.

Contoh:

```ts
export interface IProjectService {
  getProjectById(id: string): Promise<ServiceResponse<ProjectModel>>;
}

export const IProjectService = Symbol('IProjectService');
```

## 9. Models, Params, Mappers

Gunakan pembagian berikut:

```text
models/      // bentuk data internal atau response domain
params/      // parameter input untuk service
mappers/     // mapping dari database result ke model
enums/       // enum domain
interfaces/  // contract service
providers/   // implementasi service
```

Requirement:

- `params` digunakan untuk input service, bukan DTO.
- `models` digunakan untuk output domain/service.
- `mappers` digunakan jika transformasi data mulai kompleks.
- Jangan letakkan Prisma result mentah langsung sebagai response jika struktur response perlu stabil.

## 10. Core Layer

`libs/core` berisi reusable infrastructure:

```text
libs/core/src/
  auth/
  common/
  database/
  logger/
  queue/
  storage/
```

Requirement minimum:

- `common/models/base.model.ts` untuk `ApiExecResponse` dan `ServiceResponse`
- `common/pipes/zod.pipe.ts` untuk validation
- `database/prisma/prisma.service.ts` untuk Prisma client
- `database/database.service.ts` untuk abstraction akses DB
- `logger/logger.service.ts` untuk logging
- `core.module.ts` untuk provider umum

## 11. Response Standard

Response API harus konsisten.

Format umum:

```json
{
  "isSuccess": true,
  "message": "OK",
  "data": {}
}
```

Gunakan dua response model:

- `ApiExecResponse` untuk response dari controller ke client
- `ServiceResponse` untuk response dari service ke controller

Controller mengubah result service menjadi API response.

## 12. Error Handling

Requirement:

- Validation error mengembalikan HTTP `400`.
- Unauthorized mengembalikan HTTP `401`.
- Forbidden mengembalikan HTTP `403`.
- Resource tidak ditemukan mengembalikan HTTP `404`.
- Unexpected error mengembalikan response standar dengan message `Internal server error`.
- Error harus dilog dengan context nama controller/service dan method.

## 13. Authentication dan Authorization

Authentication menggunakan login biasa, bukan MSAL/OAuth.

Model auth yang disarankan:

- User login menggunakan email/username dan password.
- Password disimpan dalam bentuk hash, bukan plain text.
- Access token menggunakan JWT.
- Refresh token bersifat opsional, tetapi disarankan jika aplikasi membutuhkan sesi login yang panjang.
- Endpoint yang membutuhkan user login harus dilindungi dengan reusable auth guard.
- Current user dibaca dari JWT payload, lalu disediakan melalui service/decorator.

Struktur auth disimpan di:

```text
libs/core/src/auth
```

Contoh isi folder:

```text
libs/core/src/auth/
  auth.guard.ts
  auth.decorator.ts
  current-user.service.ts
  password.service.ts
  token.service.ts
```

Endpoint auth berada di aplikasi utama:

```text
apps/api/src/controllers/auth.controller.ts
apps/api/src/dtos/auth/
  login.dto.ts
  refresh-token.dto.ts
```

Endpoint minimum:

```text
POST /api/v1/auth/login
POST /api/v1/auth/refresh
POST /api/v1/auth/logout
GET  /api/v1/auth/me
```

Requirement detail:

- Auth guard dibuat reusable.
- Current user disediakan melalui service/decorator.
- Controller cukup menggunakan decorator/guard.
- Login controller melakukan validasi request, lalu memanggil auth service.
- Auth service memvalidasi credential user melalui user service/repository.
- Password harus diverifikasi menggunakan hashing library seperti `argon2` atau `bcrypt`.
- JWT secret dan expiry harus berasal dari environment variable.
- Response login minimal berisi access token dan data user yang aman untuk client.
- Data sensitif seperti password hash, refresh token hash, dan internal flags tidak boleh dikirim ke client.
- Authorization rule yang kompleks sebaiknya ditempatkan di service atau policy/helper khusus.

Contoh:

```ts
@UseAuth()
@Controller({ path: 'projects', version: '1' })
export class ProjectController {}
```

## 14. Database

Database menggunakan Prisma.

Struktur:

```text
libs/core/src/database/prisma/
  schema.prisma
  migrations/
  prisma.service.ts
```

Requirement:

- Semua schema Prisma berada di satu lokasi.
- Migration dikelola melalui script npm.
- Service tidak membuat Prisma client sendiri.
- Service harus menggunakan database provider dari `libs/core`.
- Seed data dipisah dari migration struktural jika memungkinkan.

Jika aplikasi baru tidak membutuhkan multi-brand database, `DatabaseService` cukup mengembalikan satu Prisma client.

## 15. Environment

Karena deployment hanya satu aplikasi, env cukup dibuat untuk satu app.

Contoh:

```text
.env
apps/api/env/.development.env
apps/api/env/.db.development.env
apps/api/env/.env
apps/api/env/.db.env
```

Requirement:

- `.development.env` untuk local development.
- `.db.development.env` untuk local database.
- `.env` dan `.db.env` untuk production build/deploy.
- Secret tidak boleh dicommit ke repository.

## 16. Queue dan Background Job

Queue bersifat opsional.

Jika dibutuhkan:

```text
libs/core/src/queue
libs/services/src/<domain>/queue-handlers
```

Untuk single deployment, worker dapat dipilih salah satu:

- berjalan dalam aplikasi yang sama jika workload ringan
- dibuat sebagai process terpisah jika workload berat

Requirement:

- Job handler harus dipisah dari controller.
- Job data harus punya type/interface.
- Retry, backoff, dan dead-letter handling harus dipertimbangkan untuk job penting.

## 17. File Upload dan Storage

Jika aplikasi membutuhkan upload file:

```text
libs/core/src/storage
```

Requirement:

- Storage provider dibuat interface-based.
- Controller hanya menerima file/request.
- Service menentukan business rule upload.
- Storage provider menangani presigned URL, upload path, dan delete file.

## 18. Testing

Testing menggunakan Vitest.

Struktur:

```text
libs/test/src/
  setup.ts
  apps/
    api/
      project.spec.ts
      user.spec.ts
```

Requirement:

- Unit test untuk service penting.
- DTO validation test untuk schema yang kompleks.
- Integration test untuk endpoint utama.
- Mock database atau test database harus disiapkan.
- Test harus bisa dijalankan dengan satu command:

```bash
npm run test
```

## 19. Build dan Deployment

Karena hanya satu aplikasi, build cukup menargetkan `api`.

Command yang disarankan:

```bash
npm run dev
npm run build
npm run start:prod
```

Deployment target dapat berupa:

- Docker container
- VM/server biasa
- AWS Lambda
- ECS/Fargate
- Kubernetes

Requirement:

- Hanya ada satu entrypoint deployment.
- Semua endpoint tersedia dari satu base URL.
- Swagger hanya aktif berdasarkan environment flag.
- Health check tersedia sebagai API endpoint:

```text
GET /api/v1/health/check
```

Opsional untuk load balancer atau container orchestrator, aplikasi juga boleh menyediakan endpoint non-versioned:

```text
GET /health
```

## 20. API Documentation

Swagger/OpenAPI disediakan untuk development dan staging.

Requirement:

- Swagger aktif jika env `SHOW_SWAGGER=true`.
- Setiap controller memakai route versioning.
- Auth header didokumentasikan.
- DTO schema sebaiknya bisa terbaca di Swagger.

## 21. Naming Convention

File naming:

```text
project.service.ts
project.interface.ts
project.model.ts
project.param.ts
project.mapper.ts
project-status.enum.ts
create-project.dto.ts
```

Class naming:

```text
ProjectService
IProjectService
ProjectModel
CreateProjectParam
ProjectStatus
CreateProjectDto
```

Folder naming:

```text
kebab-case
```

## 22. Development Rules

Requirement penting:

- Jangan letakkan business logic di controller.
- Jangan inject concrete service langsung jika service tersebut punya interface token.
- Jangan campur DTO HTTP dengan param service.
- Jangan return raw database object jika response contract perlu stabil.
- Jangan buat duplicate helper jika sudah ada di `libs/core`.
- Tambahkan test untuk logic yang punya branching, validasi penting, atau query kompleks.

## 23. Minimum Deliverable

Versi awal backend dianggap siap jika sudah memiliki:

- satu Nest app di `apps/api`
- `CoreModule`
- Prisma database setup
- standardized response model
- Zod validation pipe
- auth login biasa dengan email/username + password
- password hashing
- JWT auth guard
- minimal 1 domain lengkap dengan controller, DTO, interface, service, model, dan param
- Swagger optional via env flag
- health check endpoint `GET /api/v1/health/check`
- test setup dengan Vitest
- Dockerfile atau deployment instruction

## 24. Kesimpulan Arsitektur

Aplikasi baru menggunakan pendekatan single deployable backend dengan struktur internal modular.

Ringkasnya:

```text
apps/api      = satu-satunya aplikasi yang dijalankan/deploy
libs/core     = infrastruktur umum
libs/services = business/domain logic
libs/test     = testing utilities dan specs
```

Dengan pendekatan ini, aplikasi tetap sederhana untuk deployment, tetapi codebase tetap rapi dan siap berkembang ketika domain bertambah.
