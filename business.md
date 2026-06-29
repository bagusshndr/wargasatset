You are a senior business analyst, product strategist, and government digital transformation consultant.

I want to build and sell an application named "WargaSatSet".

WargaSatSet is a modern RT/RW and citizen management platform for Indonesian neighborhoods, villages, and kelurahan.

Please create a complete business planning document for this application.

The application is intended to be sold to:
- Kelurahan
- Kecamatan
- Pemerintah Kota/Kabupaten
- RT/RW organizations
- Residential complexes or housing communities

Main positioning:
WargaSatSet helps RT/RW and kelurahan manage citizen data, household data, dues, cash flow, announcements, reports, letters, organizational structure, SK Pengurus, security officers, cleaning officers, and neighborhood administration in one modern digital platform.

The business document must include:

1. Product Overview
Explain what WargaSatSet is, who it is for, and what problems it solves.

2. Background Problem
Explain common problems in RT/RW and kelurahan administration, such as:
- Citizen data is still recorded manually
- RT/RW dues are not transparent
- Difficult to know who has paid and who has not
- Monthly cash flow is not well documented
- Expenditure records are scattered
- SK Pengurus and structure of RT/RW are not well organized
- Reports from citizens are handled manually through WhatsApp
- Announcements are easily missed
- Letter requests are still handled manually
- Citizen data must be repeatedly typed into letter documents
- Letter document formats are inconsistent between RT/RW areas
- Citizens cannot easily track, download, or verify completed letters
- RT approval and signature processes are difficult to audit
- There is no secure verification mechanism for issued letters
- No structured dashboard for RT/RW and kelurahan

3. Target Users
Define user segments:
- Super Admin / Platform Owner
- Admin Kota/Kabupaten
- Admin Kecamatan
- Admin Kelurahan
- Admin RW
- Admin RT
- Ketua RT
- Sekretaris RT
- Bendahara RT
- PIC Keamanan
- PIC Kebersihan
- Satpam
- Petugas Kebersihan
- Warga

4. Main Value Proposition
Explain the key value of WargaSatSet:
- Digital citizen database
- Transparent RT/RW dues
- Clear monthly income and expense reports
- Organized RT/RW management structure
- SK Pengurus tracking by period
- Easier citizen reports
- Easier official announcements
- Easier letter administration
- Better public trust through financial transparency
- Faster RT/RW administration

5. Core Features
Explain the most important features:

A. Dashboard
- Total citizens
- Total households
- Total houses
- Total monthly dues
- Total paid dues
- Total unpaid dues
- Total monthly income
- Total monthly expenses
- RT cash balance
- Latest reports
- Latest announcements

B. Region Management
- Province
- City/Regency
- District/Kecamatan
- Village/Kelurahan
- RW
- RT

C. RT/RW Management Structure
- Ketua RT
- Sekretaris
- Bendahara
- PIC Keamanan
- PIC Kebersihan
- PIC Sosial
- Satpam
- Petugas Kebersihan
- Operational officers
- Monthly salary or fee for officers

D. SK Pengurus RT/RW
- SK number
- SK title
- Issued by
- SK date
- Start period
- End period
- Active/expired status
- Upload SK file
- History of RT/RW management structure by period

E. Citizen Data Management
- Citizen profile
- Head of family
- Family members
- NIK
- Family card number
- Address
- House number/block
- Citizen status: permanent, rent, boarding house, temporary
- Citizen verification
- Citizen moved in/moved out

F. Household Management
- Family card data
- Head of household
- Family members
- Address
- Occupancy status
- Number of occupants

G. House / Residence Management
- House number
- Block/gang
- House status
- Owner name
- Current occupant
- Occupant count

H. Dues Management
- Dues type
- Monthly dues
- Security dues
- Cleaning dues
- RT/RW cash dues
- Custom dues
- Generate monthly bills
- Track who has paid
- Track who has not paid
- Payment history
- Monthly dues report per RT

I. RT Cash Flow
- Income
- Expense
- Opening balance
- Closing balance
- Monthly financial report
- Expense category
- Proof of transaction
- Salary for security officers
- Fee for cleaning officers
- Other operational expenses

J. Citizen Reports
- General citizen reports
- Security and order reports
- Emergency reports
- Cleanliness and environment reports
- Public facility reports
- Report status tracking
- Upload photo evidence

K. Announcements
- RT announcement
- RW announcement
- Kelurahan announcement
- Meeting schedule
- Meeting result
- Environmental activity information

L. Letter Administration
- Citizen letter request
- Automatic citizen data retrieval from verified citizen records
- One universal letter template for all letter types in the MVP
- Dynamic letter title and purpose based on the selected letter type and citizen's reason
- Automatic draft document generation
- RT notification for new letter requests
- RT review, approval, rejection, and digital signing
- Citizen notification when the letter is approved, rejected, or completed
- Reusable secure download link for the completed letter
- Letter request status and complete status history
- Internal letter validity verification based on server data and document hash
- One QR Code on the completed letter for the RT digital signature
- Common letter types:
  - Surat Pengantar RT/RW
  - Surat Domisili
  - Surat Keterangan Usaha
  - Surat Keterangan Tidak Mampu
  - Surat Pengantar SKCK
  - Surat Pindah/Datang
  - Surat Kematian/Kelahiran

Letter Request Flow - Citizen Point of View:
1. The citizen selects the required letter type.
2. The citizen provides the reason or purpose for requesting the letter.
   - Example letter type: Surat Keterangan Domisili
   - Example reason or purpose: Pengajuan Pinjaman
   - Generated document meaning: Surat Keterangan Domisili untuk keperluan Pengajuan Pinjaman
3. The system identifies the logged-in citizen and retrieves verified citizen data, including:
   - NIK
   - Full name
   - Address
   - Place of birth
   - Date of birth
   - Family card number when required
   - RT, RW, and kelurahan information
4. The system reads the selected letter type and the citizen's reason or purpose.
5. The system merges the citizen data, letter type, and reason into one universal active letter template.
6. The system generates a preview or draft letter for citizen confirmation.
7. After confirmation, the request is submitted and the system notifies the appropriate RT administrator or Ketua RT.
8. The citizen can track the request status and view notes from the RT.
9. When the RT approves and signs the letter, the system generates the final PDF containing the RT digital signature QR Code.
10. The system notifies the citizen and provides a secure download link.
11. The citizen can use the link repeatedly while the letter remains active and has not been revoked.

Letter Request Flow - RT Point of View:
1. Ketua RT or an authorized RT administrator must first complete the online signer profile.
2. The signer profile contains:
   - Full name
   - Position
   - RT and RW area
   - Term of office
   - Signature image or digital signature identity
   - Active or inactive signer status
3. The RT receives a notification when a citizen submits a letter request.
4. The RT reviews the citizen data, selected letter type, reason or purpose, supporting documents, and generated draft.
5. The RT can:
   - Request a revision
   - Reject the request with a reason
   - Approve the request
6. After approval, Ketua RT performs a final signing confirmation.
7. The system records the signer, approval time, signing time, document version, and document hash.
8. The system places only the RT digital signature QR Code into the final PDF.
9. The completed letter is stored by the system and made available to the citizen.

Recommended Letter Status Flow:
- DRAFT: The citizen has not submitted the request.
- SUBMITTED: The request has been submitted to the RT.
- UNDER_REVIEW: The RT is reviewing the request.
- REVISION_REQUIRED: The citizen must update data or supporting documents.
- REJECTED: The RT rejected the request and provided a reason.
- APPROVED: The RT approved the contents of the letter.
- SIGNED: Ketua RT completed the signing confirmation.
- COMPLETED: The final PDF is available to the citizen.
- REVOKED: The letter is no longer valid and its verification page shows the revocation reason.

QR Code and Letter Verification Requirements:

1. RT Digital Signature QR Code
- Represents the identity and signing action of Ketua RT.
- Must be generated only after the authorized signer confirms the signing action.
- The QR Code should point to a secure signature verification page.
- The verification page should display:
  - Signer name
  - Position
  - RT/RW
  - Term of office
  - Signing date and time
  - Signature record ID
  - Signature status: valid, inactive, or revoked
- The QR Code must not directly expose sensitive personal data or signature files.
- This is the only QR Code displayed on the final PDF.

2. Internal Letter Validity Verification
- Letter validity and integrity are still recorded by the system but are not displayed as a second QR Code on the final PDF.
- The system stores a secure verification token for internal or authorized verification needs.
- The internal verification data should include:
  - Official letter number
  - Letter type
  - Issue date
  - Issuing RT/RW
  - Citizen name in a privacy-safe format
  - Document version
  - Document hash or integrity code
  - Letter status: valid, expired, or revoked
  - Revocation reason when applicable
- Verification results must be derived from server data and the stored document hash.
- The internal verification link must not be printed on the citizen's final letter.

Letter Number Recommendation:
- The official letter number is generated only after approval.
- Example format:
  - 001/SK-DOM/RT-005/RW-003/VI/2026
- The numbering components may include:
  - Sequential number
  - Letter type code
  - RT number
  - RW number
  - Month in Roman numerals
  - Year
- Number sequences must be configurable by tenant and protected from duplication.

Universal Template and Document Requirements:
- The MVP uses one universal active letter template for all letter types.
- A separate document layout is not required for each letter type.
- The selected letter type determines the dynamic letter title.
- The citizen's reason or purpose determines the purpose statement inside the letter.
- The universal template contains:
  - RT/RW letterhead
  - Dynamic letter title
  - Official letter number
  - Opening statement
  - Citizen identity section
  - Dynamic statement based on the selected letter type
  - Reason or purpose section
  - Closing statement
  - Issue location and date
  - Ketua RT signer information
  - RT digital signature QR Code
- The template supports placeholders such as:
  - `{{letter_type}}`
  - `{{letter_number}}`
  - `{{citizen_name}}`
  - `{{nik}}`
  - `{{family_card_number}}`
  - `{{birth_place}}`
  - `{{birth_date}}`
  - `{{address}}`
  - `{{rt_number}}`
  - `{{rw_number}}`
  - `{{village_name}}`
  - `{{request_reason}}`
  - `{{issue_date}}`
  - `{{signer_name}}`
  - `{{signer_position}}`
- Example generated content:
  - Letter type: Surat Keterangan Domisili
  - Reason: Pengajuan Pinjaman
  - Title: SURAT KETERANGAN DOMISILI
  - Purpose statement: Surat ini dibuat untuk keperluan Pengajuan Pinjaman.
- Recommended universal letter template:

  ```
  [KOP SURAT RT/RW]

                         {{LETTER_TYPE}}
                  Nomor: {{LETTER_NUMBER}}

  Yang bertanda tangan di bawah ini:

  Nama       : {{SIGNER_NAME}}
  Jabatan    : {{SIGNER_POSITION}}
  Wilayah    : RT {{RT_NUMBER}} / RW {{RW_NUMBER}},
               Kelurahan {{VILLAGE_NAME}}

  Dengan ini menerangkan bahwa:

  Nama                  : {{CITIZEN_NAME}}
  NIK                   : {{NIK}}
  Nomor Kartu Keluarga  : {{FAMILY_CARD_NUMBER}}
  Tempat/Tanggal Lahir  : {{BIRTH_PLACE}}, {{BIRTH_DATE}}
  Alamat                : {{ADDRESS}}

  Berdasarkan data administrasi warga yang tercatat pada wilayah kami,
  nama tersebut di atas benar merupakan warga RT {{RT_NUMBER}} /
  RW {{RW_NUMBER}}, Kelurahan {{VILLAGE_NAME}}.

  Surat {{LETTER_TYPE}} ini dibuat untuk keperluan:

                         {{REQUEST_REASON}}

  Demikian surat ini dibuat dengan sebenarnya agar dapat dipergunakan
  sebagaimana mestinya.

  {{ISSUE_LOCATION}}, {{ISSUE_DATE}}
  Ketua RT {{RT_NUMBER}}

                         [QR TANDA TANGAN RT]
                         {{SIGNER_NAME}}
  ```

- Text inside `{{LETTER_TYPE}}` and `{{REQUEST_REASON}}` is dynamic, while the overall layout and standard wording remain the same for all MVP letter requests.
- The universal template may be configured per tenant for letterhead, standard wording, closing text, and signer placement.
- Template changes create a new universal template version and do not modify previously issued documents.
- A generated draft must be separated from the signed final document.
- The final document must be stored as an immutable version.
- Any change after signing must create a new document version and require a new signature.
- The system stores the final PDF, document hash, generated time, signer, and template version.
- Download links must use secure, unguessable tokens and may be revoked by authorized administrators.
- The internal verification token and the citizen download link must be treated separately and must have different access purposes.

Digital Signature Business Note:
- The initial MVP may use an internal digital approval mark consisting of signer authentication, signing confirmation, audit trail, document hash, and QR verification.
- This internal mechanism must not automatically be marketed as a legally certified Indonesian electronic signature.
- If legally certified electronic signatures are required, WargaSatSet should integrate with an Indonesian certified electronic signature provider or PSrE and follow applicable regulations.

6. MVP Scope
Create a prioritized MVP feature list.

Priority 1:
- Login and role management
- Region structure
- RT/RW structure
- SK Pengurus
- Citizen data
- Household data
- House data
- Dues management
- RT cash flow
- Officer data
- Announcement
- Citizen report
- Letter request
- Automatic citizen data retrieval for letter requests
- Universal letter template configuration and document generation
- RT letter review and approval
- RT signer profile and signing confirmation
- Final PDF generation
- RT signature QR Code
- Internal letter validity token and document hash
- Secure reusable citizen download link
- Letter status history and audit trail

Priority 2:
- Import/export citizen data
- Upload/download files
- Advanced financial report
- PDF/Excel export
- Citizen self-registration
- Citizen verification
- Mobile responsive citizen portal
- Supporting document requirements per letter type
- Universal letter template versioning
- Configurable official letter numbering
- Email and in-app letter notifications
- Letter revocation and document version management

Priority 3:
- Panic button
- WhatsApp notification
- Payment gateway / QRIS
- Advanced analytics
- Integration with government system
- Multi-language support
- Certified electronic signature or PSrE integration

7. Business Model
Create several business models:
- SaaS subscription
- On-premise license
- Annual license
- Implementation fee
- Maintenance fee
- Custom development fee
- Training fee
- Data migration fee

8. Recommended Pricing Strategy
Give practical pricing recommendations for Indonesian government/kelurahan market.

Create pricing examples:
- RT/RW starter package
- Kelurahan package
- Kecamatan package
- Kota/Kabupaten enterprise package
- On-premise implementation package
- Annual maintenance package

9. Package Structure
Create 3 business packages:

A. Basic Package
For small RT/RW or pilot project.

B. Pro Package
For kelurahan with multiple RW/RT.

C. Enterprise / On-Premise Package
For government server deployment, multi-kelurahan, custom support, and licensing.

For each package, explain:
- Included features
- User limit
- RT/RW limit
- Support level
- Pricing suggestion
- Best target customer

10. Sales Strategy
Explain how to sell this product:
- Pilot to one RT/RW first
- Approach kelurahan
- Prepare demo dashboard
- Show financial transparency feature
- Show citizen data management
- Show monthly dues report
- Show SK Pengurus tracking
- Offer free trial/pilot
- Convert pilot into paid contract

11. Proposal Structure
Create a proposal outline for offering WargaSatSet to kelurahan.

Proposal sections:
- Cover
- Executive summary
- Background problem
- Proposed solution
- Key features
- Benefits for kelurahan
- Benefits for RT/RW
- Benefits for citizens
- Implementation plan
- Timeline
- Pricing
- Maintenance and support
- Legal and licensing notes
- Closing

12. Implementation Timeline
Create realistic implementation phases:
- Phase 1: Discovery and setup
- Phase 2: Data preparation
- Phase 3: Deployment
- Phase 4: Training
- Phase 5: Pilot
- Phase 6: Go-live
- Phase 7: Support and maintenance

13. Operational Workflow
Explain practical workflows:
- RT admin inputs citizen data
- Bendahara records dues payment
- Bendahara records expenses
- Citizen submits report
- RT admin updates report status
- Citizen selects a letter type and enters the reason or purpose
- System retrieves verified citizen data and generates a draft from the universal active template
- System notifies the appropriate RT
- RT reviews the request and generated document
- RT requests revision, rejects, or approves the request
- Authorized Ketua RT confirms the digital signing action
- System generates the final PDF with only the RT signature QR Code
- System records the audit trail and document hash
- System notifies the citizen and provides a secure reusable download link
- The system can verify letter validity from the stored server data and document hash when required
- Kelurahan monitors data

14. Key Selling Points
Create strong selling points:
- More transparent dues
- Easier monthly financial reports
- Organized RT/RW data
- Better public trust
- Faster administration
- Better reporting
- Better documentation for SK Pengurus
- Suitable for modern kelurahan digitalization

15. Risk and Mitigation
Explain business risks and mitigation:
- Low digital adoption
- Resistance from RT/RW
- Data privacy concern
- Government procurement process
- Infrastructure limitation
- Training requirement
- Maintenance dependency

16. Marketing Copy
Create marketing copy in Indonesian:
- Short tagline
- Website headline
- Brochure description
- WhatsApp sales message
- Pitch deck opening
- Demo presentation script

Tone:
- Professional
- Friendly
- Suitable for Indonesian government and local community
- Slightly modern and catchy, but still polite

Application name:
WargaSatSet

Possible tagline:
"Urusan warga jadi sat-set."

Please generate the complete business planning document in Indonesian.
Make it structured, practical, and ready to be used for proposal, pitch deck, and sales discussion.
