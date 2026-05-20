You are an expert senior fullstack engineer, software architect, and technical lead.

I already have an existing root folder named:

WargaSatSet/

Do not create a new root folder.

Inside the existing WargaSatSet folder, create two separate projects:

WargaSatSet/
  BE/
  FE/

BE is the Backend API.
FE is the Frontend Web App.

Application name:
WargaSatSet

Tagline:
Urusan warga jadi sat-set.

==================================================
MAIN APPLICATION CONTEXT
==================================================

WargaSatSet is a modern RT/RW and citizen management platform.

The application is focused on:
- Kelurahan
- RW
- RT
- Warga

The purpose is to help kelurahan monitor RW and RT data, help RW monitor RT data, help RT manage warga, household, houses, dues, cash flow, reports, announcements, letters, SK Pengurus, and operational officers, and help citizens access their own data, dues, announcements, reports, and letter requests.

The administrative hierarchy must be:

Province → City/Regency → District/Kecamatan → Village/Kelurahan → RW → RT → Citizen

However, the active application roles are only:

1. SUPER_ADMIN
2. VILLAGE_ADMIN
3. RW_ADMIN
4. RT_ADMIN
5. CITIZEN

Do not create CITY_ADMIN and DISTRICT_ADMIN as application roles.

City and District are only administrative reference data for grouping villages/kelurahan, not active user roles.

==================================================
TECH STACK
==================================================

Backend:
- NestJS
- TypeScript
- MySQL
- Prisma ORM
- REST API
- JWT Authentication
- Domain Driven Design architecture
- Role-based access control
- Area-based access control
- Tenant-based data isolation
- Unit testing required
- File upload/download support
- Import/export support for selected modules

Frontend:
- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- React Query / TanStack Query
- React Hook Form
- Zod validation
- Axios
- Modern responsive UI
- Compatible with Desktop, Tablet, and Mobile
- Reusable components
- Integrated with Backend API

==================================================
TENANT CONCEPT
==================================================

The app must be multi-tenant ready.

Each tenant represents one kelurahan/domain.

Example:

Tenant:
- Kelurahan Kedung Badak
- Domain: kedungbadak.wargasatset.test
- Village: Kedung Badak

For this implementation:
- All important tenant-owned entities must have tenantId.
- Each request should resolve tenant from domain/header or selected access.
- Tenant data must be isolated.
- Village Admin belongs to one tenant/kelurahan.
- RW Admin belongs to one RW inside one tenant.
- RT Admin belongs to one RT inside one tenant.
- Citizen belongs to one tenant/RT.

Create a License placeholder entity only.
Do not implement full signed license validation yet.
The license module will be developed later.

==================================================
SUPER ADMIN RULE
==================================================

SUPER_ADMIN is platform owner only.

SUPER_ADMIN should be held only by the application owner.

Do not allow public registration to create SUPER_ADMIN.

Do not allow Village Admin, RW Admin, RT Admin, or Citizen to create, update, delete, or assign SUPER_ADMIN role.

SUPER_ADMIN should be created only by database seed or internal CLI script.

SUPER_ADMIN has tenantId = null because it is not bound to any kelurahan.

Only SUPER_ADMIN can:
- Create tenant / kelurahan client
- Manage tenant status
- Manage global region master data
- Create Village Admin for a tenant
- View all tenants
- Manage global application settings
- View license placeholder/config

Important:
- Even SUPER_ADMIN cannot activate a tenant without a valid license placeholder status.
- For now, implement simple license placeholder validation:
  - Tenant can only be ACTIVE if it has an ACTIVE license record.
  - Full digital signature/private key/public key validation will be implemented later.

==================================================
ROLE ACCESS RULES
==================================================

SUPER_ADMIN:
- Can manage all tenants/kelurahan.
- Can manage master region data.
- Can manage application-wide configuration.
- Can monitor all kelurahan.
- Can create Village Admin for tenant.
- Cannot be created from public registration.

VILLAGE_ADMIN:
- Can manage and monitor one assigned kelurahan.
- Can manage RW and RT under the assigned kelurahan.
- Can create/manage RW Admin and RT Admin users.
- Can view citizen summaries per RW/RT.
- Can view reports and announcements under the kelurahan.
- Can view financial summaries if permission is enabled.
- Cannot access other tenants.
- Cannot create SUPER_ADMIN.

RW_ADMIN:
- Can manage and monitor one assigned RW.
- Can view all RT under the assigned RW.
- Can view citizen summaries per RT.
- Can create RW-level announcements.
- Can view reports under the RW.
- Can view RT financial summaries if permission is enabled.
- Cannot access other RW/tenant.
- Cannot create SUPER_ADMIN.

RT_ADMIN:
- Can manage one assigned RT.
- Can input and edit citizen data inside their RT.
- Can manage households and houses.
- Can manage dues and payments.
- Can manage RT cash flow, income, and expenses.
- Can manage SK Pengurus RT and RT organization members.
- Can manage Satpam, Petugas Kebersihan, and operational officers.
- Can create RT announcements.
- Can process citizen reports.
- Can process letter requests.
- Cannot access other RT/tenant.
- Cannot create SUPER_ADMIN.

CITIZEN:
- Can view their own profile and household.
- Can view dues and payment status.
- Can create citizen reports.
- Can view announcements.
- Can request letters.
- Can upload attachments or proof files when required.

==================================================
BACKEND REQUIREMENTS
==================================================

Create backend inside:

BE/

Use NestJS with TypeScript.

Use Domain Driven Design structure.

Suggested BE folder structure:

BE/
  src/
    modules/
      auth/
        domain/
          entities/
          value-objects/
          repositories/
          services/
        application/
          dto/
          use-cases/
          commands/
          queries/
          interfaces/
        infrastructure/
          prisma/
          repositories/
        presentation/
          controllers/
          guards/
          routes/
      users/
      roles/
      tenants/
      licenses/
      regions/
      organization/
      citizens/
      households/
      houses/
      dues/
      cash-flow/
      reports/
      announcements/
      letters/
      files/
    shared/
      domain/
        entities/
        value-objects/
        errors/
      application/
        dto/
        interfaces/
      infrastructure/
        database/
        prisma/
        storage/
      presentation/
        guards/
        middlewares/
        interceptors/
        responses/
      utils/
    prisma/
      schema.prisma
      seed.ts
    test/
    app.module.ts
    main.ts

For every main module, use this pattern where applicable:

domain/
- Entity
- Domain model
- Repository interface
- Domain service if needed

application/
- DTO
- Use cases
- Interface service
- Application service

infrastructure/
- Prisma repository implementation
- External service implementation if needed

presentation/
- Controller
- Request validation
- Guards if needed

Backend must include:
- DTO
- Model
- Entity
- Service
- Interface Service
- Repository Interface
- Prisma Repository
- Controller
- Unit Test
- Validation
- Authentication guard
- Role guard
- Tenant guard
- Area access guard
- Consistent response format

==================================================
API RESPONSE FORMAT
==================================================

Use this success response format:

{
  "success": true,
  "message": "Success message",
  "data": {},
  "errors": null
}

Use this error response format:

{
  "success": false,
  "message": "Error message",
  "data": null,
  "errors": []
}

==================================================
DATABASE
==================================================

Use MySQL with Prisma.

Create Prisma schema for these main entities:

Tenant
License
User
Role
UserAccess

Province
City
District
Village
RW
RT

OrganizationStructure
OrganizationMember
OrganizationDecree

Citizen
Household
House

DueType
DueBill
DuePayment

CashTransaction
CashCategory

Report
ReportCategory

Announcement

LetterType
LetterRequest

FileAsset

AuditLog

==================================================
ENTITY DETAILS
==================================================

Tenant:
- id
- name
- slug
- domain
- provinceId nullable
- cityId nullable
- districtId nullable
- villageId nullable
- status: ACTIVE, INACTIVE, SUSPENDED
- createdAt
- updatedAt

License:
- id
- tenantId
- licenseKey
- packageName
- status: ACTIVE, INACTIVE, EXPIRED
- startDate
- endDate
- maxRW nullable
- maxRT nullable
- maxUsers nullable
- notes nullable
- createdAt
- updatedAt

Important license placeholder rule:
- Tenant can only be ACTIVE if license status is ACTIVE.
- Full signed license validation is not required in this technical implementation yet.
- Prepare license service interface so digital signature validation can be added later.

User:
- id
- tenantId nullable
- fullName
- email
- phoneNumber
- passwordHash
- status: ACTIVE, INACTIVE, PENDING_VERIFICATION
- createdAt
- updatedAt

Role:
- id
- code
- name
- description

Role codes must only be:
- SUPER_ADMIN
- VILLAGE_ADMIN
- RW_ADMIN
- RT_ADMIN
- CITIZEN

UserAccess:
- id
- userId
- roleId
- tenantId nullable
- provinceId nullable
- cityId nullable
- districtId nullable
- villageId nullable
- rwId nullable
- rtId nullable
- citizenId nullable
- isDefault
- createdAt
- updatedAt

Province:
- id
- code
- name

City:
- id
- provinceId
- code
- name
- type: CITY, REGENCY

District:
- id
- cityId
- code
- name

Village:
- id
- districtId
- code
- name
- type: KELURAHAN, DESA

RW:
- id
- villageId
- number
- name

RT:
- id
- rwId
- number
- name

OrganizationDecree:
- id
- tenantId
- rtId nullable
- rwId nullable
- decreeNumber
- title
- issuedBy
- decreeDate
- periodStart
- periodEnd
- status: ACTIVE, INACTIVE, EXPIRED
- fileAssetId nullable
- createdAt
- updatedAt

OrganizationStructure:
- id
- tenantId
- rtId nullable
- rwId nullable
- decreeId nullable
- name
- periodStart
- periodEnd
- status: ACTIVE, INACTIVE
- createdAt
- updatedAt

OrganizationMember:
- id
- tenantId
- organizationStructureId
- citizenId nullable
- fullName
- phoneNumber nullable
- position
- memberType: MANAGEMENT, SECURITY, CLEANING, OPERATIONAL
- monthlySalary nullable
- status: ACTIVE, INACTIVE
- notes nullable
- createdAt
- updatedAt

Household:
- id
- tenantId
- familyCardNumber
- familyHeadCitizenId nullable
- rtId
- rwId
- villageId
- address
- houseNumber
- block nullable
- occupancyStatus: OWNED, RENTED, BOARDING_HOUSE, EMPTY
- createdAt
- updatedAt

Citizen:
- id
- tenantId
- userId nullable
- householdId nullable
- fullName
- nik
- familyCardNumber
- birthPlace nullable
- birthDate nullable
- gender: MALE, FEMALE
- religion nullable
- maritalStatus nullable
- occupation nullable
- phoneNumber nullable
- email nullable
- address
- houseNumber nullable
- block nullable
- citizenStatus: PERMANENT, RENT, BOARDING_HOUSE, TEMPORARY
- isFamilyHead
- familyRelation nullable
- provinceId
- cityId
- districtId
- villageId
- rwId
- rtId
- status: ACTIVE, PENDING_VERIFICATION, REJECTED, INACTIVE, MOVED_OUT
- createdAt
- updatedAt

House:
- id
- tenantId
- rtId
- rwId
- villageId
- address
- houseNumber
- block nullable
- status: OCCUPIED, EMPTY, RENTED, BOARDING_HOUSE, OWNED
- ownerName nullable
- currentOccupantName nullable
- occupantCount
- createdAt
- updatedAt

DueType:
- id
- tenantId
- rtId nullable
- name
- description nullable
- defaultAmount
- billingCycle: MONTHLY, WEEKLY, YEARLY, ONCE
- isActive
- createdAt
- updatedAt

DueBill:
- id
- tenantId
- dueTypeId
- householdId nullable
- citizenId nullable
- amount
- periodMonth nullable
- periodYear nullable
- status: UNPAID, PAID, PARTIAL, OVERDUE
- dueDate nullable
- rtId
- createdAt
- updatedAt

DuePayment:
- id
- tenantId
- dueBillId
- amountPaid
- paymentDate
- paymentMethod nullable
- proofFileAssetId nullable
- notes nullable
- createdAt

CashCategory:
- id
- tenantId
- name
- type: INCOME, EXPENSE
- isActive
- createdAt
- updatedAt

CashTransaction:
- id
- tenantId
- rtId nullable
- rwId nullable
- transactionType: INCOME, EXPENSE
- categoryId
- amount
- transactionDate
- description
- proofFileAssetId nullable
- recordedByUserId
- createdAt
- updatedAt

ReportCategory:
- id
- tenantId nullable
- name
- reportType: SECURITY, EMERGENCY, ENVIRONMENT, PUBLIC_FACILITY, OTHER
- isActive

Report:
- id
- tenantId
- title
- description
- categoryId
- reportType: SECURITY, EMERGENCY, ENVIRONMENT, PUBLIC_FACILITY, OTHER
- location nullable
- latitude nullable
- longitude nullable
- photoFileAssetId nullable
- status: SUBMITTED, IN_PROGRESS, RESOLVED, REJECTED
- submittedByUserId
- handledByUserId nullable
- rtId nullable
- rwId nullable
- villageId nullable
- resolutionNotes nullable
- createdAt
- updatedAt

Announcement:
- id
- tenantId
- title
- content
- targetLevel: VILLAGE, RW, RT
- villageId nullable
- rwId nullable
- rtId nullable
- attachmentFileAssetId nullable
- createdByUserId
- publishedAt
- createdAt
- updatedAt

LetterType:
- id
- tenantId nullable
- name
- description nullable
- isActive

LetterRequest:
- id
- tenantId
- citizenId
- letterTypeId
- requestNumber
- purpose
- status: SUBMITTED, REVIEWED, APPROVED, REJECTED, COMPLETED
- notes nullable
- attachmentFileAssetId nullable
- rtId
- rwId
- villageId
- createdAt
- updatedAt

FileAsset:
- id
- tenantId nullable
- originalName
- fileName
- mimeType
- size
- path
- url nullable
- module
- uploadedByUserId nullable
- createdAt

AuditLog:
- id
- tenantId nullable
- userId nullable
- action
- module
- entityId nullable
- oldValue nullable JSON
- newValue nullable JSON
- ipAddress nullable
- userAgent nullable
- createdAt

==================================================
BACKEND MODULES AND API
==================================================

Implement CRUD APIs and supporting APIs.

Auth:
- POST /auth/register
- POST /auth/login
- GET /auth/me
- GET /auth/accesses
- POST /auth/select-access

Auth rules:
- Public registration always creates CITIZEN only.
- SUPER_ADMIN cannot be created through public registration.
- Login returns token and user access list.
- If user has multiple accesses, frontend can select active access.
- Active access should be used for tenant/area scoping.

Tenants:
- GET /tenants
- POST /tenants
- GET /tenants/:id
- PUT /tenants/:id
- PATCH /tenants/:id/status

Tenant rules:
- Only SUPER_ADMIN can manage tenants.
- Tenant activation requires ACTIVE license placeholder.

Licenses:
- GET /licenses
- POST /licenses
- GET /licenses/:id
- PUT /licenses/:id
- PATCH /licenses/:id/status

License rules:
- Only SUPER_ADMIN can manage licenses.
- License is placeholder for now.
- Prepare interface for future signed license validation.

Regions:
- CRUD Province
- CRUD City
- CRUD District
- CRUD Village
- CRUD RW
- CRUD RT
- Cascading endpoints:
  - GET /regions/cities?provinceId=
  - GET /regions/districts?cityId=
  - GET /regions/villages?districtId=
  - GET /regions/rws?villageId=
  - GET /regions/rts?rwId=

Users:
- GET /users
- POST /users
- GET /users/:id
- PUT /users/:id
- PATCH /users/:id/status
- POST /users/:id/accesses

User rules:
- Only SUPER_ADMIN can create Village Admin.
- Village Admin can create RW Admin and RT Admin under their tenant.
- RW Admin can create RT Admin under their RW if allowed.
- RT Admin cannot create admin users by default.
- No one except internal seed/CLI should create SUPER_ADMIN.

Organization:
- CRUD SK Pengurus
- Upload/download SK file
- CRUD organization structure
- CRUD organization member
- Manage Ketua RT, Sekretaris, Bendahara, PIC, Satpam, Petugas Kebersihan
- Store monthly salary/fee for operational officers

Citizens:
- CRUD citizen
- Citizen detail
- Citizen verification
- Approve/reject citizen
- Deactivate citizen
- Import citizens from Excel/CSV
- Export citizens to Excel/CSV
- Upload/download citizen-related files if needed

Households:
- CRUD household
- Link citizen to household
- Export household data

Houses:
- CRUD house
- Track occupied/empty/rented/boarding house/owned

Dues:
- CRUD due type
- Generate monthly due bills
- Record due payment
- Upload/download payment proof
- Get paid/unpaid list
- Monthly dues summary per RT
- Export dues report

Cash Flow:
- CRUD cash category
- Create income transaction
- Create expense transaction
- Upload/download proof file
- Monthly cash flow summary
- Opening balance
- Total income
- Total expense
- Closing balance
- Export cash flow report

Reports:
- CRUD report category
- Create citizen report
- Upload/download report photo
- Update report status
- Assign handler
- Add resolution notes
- Export report data

Announcements:
- CRUD announcement
- Upload/download attachment
- Filter by active user area

Letters:
- CRUD letter type
- Create letter request
- Upload/download attachment
- Approve/reject/complete request
- Export letter request data

Files:
- Generic file upload endpoint
- Generic file download endpoint
- File metadata storage
- Validate file type and size

Audit Logs:
- Record important changes:
  - user role changes
  - tenant status changes
  - license changes
  - citizen changes
  - due payment changes
  - cash transaction changes
  - report status changes

==================================================
IMPORT / EXPORT REQUIREMENTS
==================================================

Implement import/export where important.

Citizen import:
- Excel or CSV
- Validate required columns
- Return validation errors
- Skip or reject duplicate NIK
- Assign imported citizens to active RT area

Citizen export:
- Export filtered citizen data to Excel/CSV

Dues export:
- Export monthly dues data
- Include paid/unpaid status

Cash flow export:
- Export monthly income and expense report

Reports export:
- Export report data by date/status/type

Letters export:
- Export letter request history

Use proper services for import/export.
Do not put import/export logic inside controllers.

==================================================
FILE UPLOAD / DOWNLOAD REQUIREMENTS
==================================================

Support upload and download for modules that need it:

- SK Pengurus file
- Payment proof
- Cash transaction proof
- Citizen report photo
- Announcement attachment
- Letter request attachment

Store metadata in FileAsset table.

For local development, save files to local storage:

BE/uploads/

Make the storage service replaceable using an interface, so later it can be changed to S3 or another storage provider.

==================================================
UNIT TEST REQUIREMENTS
==================================================

Add unit tests for important use cases and services.

Minimum unit tests:
- Auth login use case
- Tenant activation with license placeholder
- Region service
- Citizen create/update use case
- Citizen import validation service
- Due bill generation service
- Due payment service
- Cash transaction service
- Report status update service
- Organization member service
- File upload validation service
- Role and access guard logic

Use Jest.

Make sure tests are organized clearly.

==================================================
FRONTEND REQUIREMENTS
==================================================

Create frontend inside:

FE/

Use:
- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- React Query / TanStack Query
- React Hook Form
- Zod
- Axios

FE folder structure:

FE/
  src/
    app/
      router/
      providers/
    components/
      ui/
        Button.tsx
        Input.tsx
        Select.tsx
        Textarea.tsx
        Modal.tsx
        Table.tsx
        DataTable.tsx
        Badge.tsx
        Card.tsx
        Tabs.tsx
        Dropdown.tsx
        DatePicker.tsx
        FileUpload.tsx
        ConfirmDialog.tsx
        EmptyState.tsx
        LoadingSkeleton.tsx
        Toast.tsx
      layout/
        DashboardLayout.tsx
        AuthLayout.tsx
        Sidebar.tsx
        Navbar.tsx
      shared/
    features/
      auth/
        pages/
        components/
        hooks/
        services/
        schemas/
      dashboard/
      tenants/
      licenses/
      regions/
      organization/
      citizens/
      households/
      houses/
      dues/
      cash-flow/
      reports/
      announcements/
      letters/
      files/
      profile/
      settings/
    lib/
      api.ts
      queryClient.ts
      auth.ts
      permissions.ts
      constants.ts
      formatters.ts
      utils.ts
    types/
    main.tsx

==================================================
FRONTEND PAGES
==================================================

Create these pages:

Auth:
- Login Page
- Register Page
- Access Selector Page

Dashboard:
- Dashboard Page with cards and charts/summary

Super Admin:
- Tenant Management Page
- License Placeholder Management Page
- Global Region Management Page

Wilayah & Pengurus:
- Region Management Page
- SK Pengurus Page
- Organization Structure Page
- Organization Member Page
- Operational Officer Page

Data Warga:
- Citizen List Page
- Citizen Create/Edit Page
- Citizen Detail Page
- Citizen Import Page
- Citizen Verification Page

Household:
- Household List Page
- Household Create/Edit Page
- Household Detail Page

House:
- House List Page
- House Create/Edit Page

Iuran & Kas:
- Due Type Page
- Monthly Due Bill Page
- Due Payment Page
- Paid/Unpaid Monitoring Page
- Cash Income Page
- Cash Expense Page
- Cash Flow Report Page

Reports:
- Report List Page
- Report Create Page
- Report Detail Page
- Report Status Update

Announcements:
- Announcement List Page
- Announcement Create/Edit Page
- Announcement Detail Page

Letters:
- Letter Type Page
- Letter Request Page
- Letter Approval Page
- Letter History Page

Settings:
- User Management Page
- Role and Access Page
- Profile Page
- App Settings Page

==================================================
FRONTEND UI/UX STYLE
==================================================

The frontend must look very modern, clean, and premium.

UI direction:
- Modern SaaS dashboard
- Clean sidebar
- Sticky top navbar
- Card-based layout
- Soft rounded corners
- Good spacing
- Responsive grid
- Mobile-friendly navigation
- Tablet-friendly layout
- Desktop dashboard layout
- Status badges
- Search and filter
- Pagination
- Loading skeletons
- Empty states
- Toast notifications
- Confirmation modals
- Clean form validation errors
- Reusable form components

Design must be compatible with:
- Mobile
- Tablet
- Desktop

The app should feel easy for warga and RT/RW users, not too technical.

Use Indonesian labels in the UI.

Examples:
- Dashboard
- Data Warga
- Iuran & Kas
- Pengumuman
- Laporan Warga
- Surat Pengantar
- Wilayah & Pengurus
- Tenant
- Lisensi

==================================================
FRONTEND API INTEGRATION
==================================================

Integrate FE with BE API.

Use Axios instance in:

FE/src/lib/api.ts

Use React Query for:
- List data
- Detail data
- Create/update/delete mutation
- Cache invalidation

Use React Hook Form + Zod for forms.

Create typed service files for every feature.

Example:
features/citizens/services/citizenService.ts
features/dues/services/dueService.ts
features/reports/services/reportService.ts

Do not hardcode API calls inside components.

==================================================
ROLE-BASED MENU
==================================================

Create role-based sidebar menu.

SUPER_ADMIN:
- Dashboard
- Tenant Management
- License Management
- Region Management
- User Management
- Settings

VILLAGE_ADMIN:
- Dashboard
- RW & RT Management
- Data Warga Summary
- Laporan Warga
- Pengumuman
- User Management
- Wilayah & Pengurus

RW_ADMIN:
- Dashboard
- RT Management
- Data Warga Summary
- Laporan Warga
- Pengumuman RW
- Wilayah & Pengurus

RT_ADMIN:
- Dashboard
- Wilayah & Pengurus
- Data Warga
- Data Keluarga
- Data Rumah
- Iuran & Kas
- Laporan Warga
- Pengumuman
- Surat Pengantar

CITIZEN:
- Dashboard
- Profil Saya
- Keluarga Saya
- Iuran Saya
- Laporan Warga
- Pengumuman
- Surat Pengantar

==================================================
SEED DATA
==================================================

Create Prisma seed file:

BE/prisma/seed.ts

Seed must include:

Roles:
- SUPER_ADMIN
- VILLAGE_ADMIN
- RW_ADMIN
- RT_ADMIN
- CITIZEN

Sample region:
- Province: Jawa Barat
- City: Kota Bogor
- District: Tanah Sareal
- Village: Kedung Badak
- RW: RW 05, RW 06
- RT under RW 05: RT 01, RT 02, RT 03
- RT under RW 06: RT 01, RT 02

Tenant:
- Kelurahan Kedung Badak
- slug: kedungbadak
- domain: kedungbadak.wargasatset.test
- status: ACTIVE

License placeholder:
- Tenant: Kelurahan Kedung Badak
- licenseKey: WSS-KDB-2026-001
- packageName: PRO
- status: ACTIVE
- startDate: 2026-01-01
- endDate: 2026-12-31
- maxRW: 20
- maxRT: 150
- maxUsers: 20000

Users with password: password123

Super Admin:
- email: superadmin@wargasatset.test
- role: SUPER_ADMIN
- tenantId: null

Village Admin:
- email: villageadmin@wargasatset.test
- role: VILLAGE_ADMIN
- tenant: Kelurahan Kedung Badak
- access: Village Kedung Badak

RW Admin:
- email: rwadmin@wargasatset.test
- role: RW_ADMIN
- tenant: Kelurahan Kedung Badak
- access: RW 05

RT Admin:
- email: rtadmin@wargasatset.test
- role: RT_ADMIN
- tenant: Kelurahan Kedung Badak
- access: RT 03 / RW 05

Citizen:
- email: warga@wargasatset.test
- role: CITIZEN
- tenant: Kelurahan Kedung Badak
- access: RT 03 / RW 05

Organization:
- SK Pengurus RT 03 / RW 05
- Period: 2026-01-01 to 2028-12-31
- Ketua RT
- Sekretaris
- Bendahara
- PIC Keamanan
- PIC Kebersihan
- 2 Satpam with monthly salary
- 1 Petugas Kebersihan with monthly fee

Households:
- Create 3 sample households in RT 03 / RW 05

Citizens:
- Create sample citizens for each household
- Connect one citizen to warga@wargasatset.test

Houses:
- Create sample houses A/10, A/11, B/05, C/01

Due Types:
- Iuran Keamanan Rp50.000
- Iuran Kebersihan Rp30.000
- Iuran Kas RT Rp20.000

Due Bills:
- Create current month due bills for sample households

Cash Categories:
Income:
- Iuran Warga
- Donasi
- Bantuan

Expense:
- Gaji Satpam
- Biaya Kebersihan
- Operasional RT
- Perbaikan Fasilitas
- Konsumsi Rapat

Cash Transactions:
- Sample income from dues
- Sample expense for satpam salary
- Sample expense for cleaning fee

Report Categories:
- Ketertiban & Keamanan
- Darurat
- Kebersihan & Lingkungan
- Fasilitas Umum
- Lainnya

Announcements:
- Jadwal Rapat Warga
- Kerja Bakti Minggu Ini
- Pengumuman Iuran Bulanan

Letter Types:
- Surat Pengantar RT/RW
- Surat Domisili
- Surat Keterangan Usaha
- Surat Keterangan Tidak Mampu
- Surat Pengantar SKCK
- Surat Pindah/Datang
- Surat Kematian/Kelahiran

Seed rules:
- Seed must be idempotent
- Use upsert where possible
- Do not duplicate data when seed is run multiple times
- Hash passwords using bcrypt
- SUPER_ADMIN must have tenantId null
- Public registration must never create SUPER_ADMIN

==================================================
ENV FILES
==================================================

Create:

BE/.env.example

With:

DATABASE_URL="mysql://root:password@localhost:3306/wargasatset"
JWT_SECRET="change-this-secret"
JWT_EXPIRES_IN="1d"
PORT=3000
UPLOAD_DIR="./uploads"

Create:

FE/.env.example

With:

VITE_API_BASE_URL="http://localhost:3000"

==================================================
README REQUIREMENTS
==================================================

Create README.md in:
- WargaSatSet/README.md
- WargaSatSet/BE/README.md
- WargaSatSet/FE/README.md

README must include:
- Project overview
- Tech stack
- Folder structure
- Setup backend
- Setup frontend
- MySQL setup
- Prisma migration
- Seed command
- Default login accounts
- API overview
- Import/export explanation
- File upload/download explanation
- Unit test command
- Role explanation
- Tenant explanation
- Super Admin explanation

Default login accounts:

SUPER_ADMIN:
email: superadmin@wargasatset.test
password: password123

VILLAGE_ADMIN:
email: villageadmin@wargasatset.test
password: password123

RW_ADMIN:
email: rwadmin@wargasatset.test
password: password123

RT_ADMIN:
email: rtadmin@wargasatset.test
password: password123

CITIZEN:
email: warga@wargasatset.test
password: password123

==================================================
IMPLEMENTATION ORDER
==================================================

Please implement in this order:

1. Use the existing WargaSatSet root folder.
2. Create BE folder.
3. Setup NestJS backend in BE.
4. Setup Prisma and MySQL.
5. Create Prisma schema.
6. Create seed file.
7. Implement shared response format.
8. Implement auth module.
9. Implement role and access module.
10. Implement tenant module.
11. Implement license placeholder module.
12. Implement region module.
13. Implement organization and SK Pengurus module.
14. Implement citizen, household, and house modules.
15. Implement dues and payment modules.
16. Implement cash flow module.
17. Implement report module.
18. Implement announcement module.
19. Implement letter module.
20. Implement file upload/download module.
21. Implement audit log module.
22. Add unit tests.
23. Create FE folder.
24. Setup React Vite frontend in FE.
25. Setup Tailwind CSS.
26. Create reusable UI components.
27. Create dashboard layout.
28. Create auth pages.
29. Integrate API with Axios and React Query.
30. Create all main feature pages.
31. Add responsive design.
32. Create README files.
33. Make sure both BE and FE can run locally.

==================================================
QUALITY REQUIREMENTS
==================================================

- Do not create a new root folder.
- Use existing WargaSatSet folder.
- Backend must be inside BE.
- Frontend must be inside FE.
- Do not put everything in one file.
- Use clean code.
- Use proper TypeScript types.
- Use DTO validation.
- Use DDD structure.
- Use service interfaces.
- Use repository interfaces.
- Use Prisma implementation in infrastructure layer.
- Use unit tests for core services/use cases.
- Use reusable frontend components.
- Use responsive design.
- Make UI modern and clean.
- Make API integration complete.
- Avoid broken imports.
- Avoid placeholder-only pages where possible.
- Centralize permission logic.
- Centralize tenant scope logic.
- All important queries must respect tenantId and active access scope.