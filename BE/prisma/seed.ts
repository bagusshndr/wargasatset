import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function role(code: string, name: string, description: string) {
  return prisma.role.upsert({
    where: { code: code as never },
    update: { name, description },
    create: { code: code as never, name, description }
  });
}

async function userWithAccess(input: {
  email: string;
  fullName: string;
  roleId: string;
  tenantId?: string | null;
  provinceId?: string;
  cityId?: string;
  districtId?: string;
  villageId?: string;
  rwId?: string;
  rtId?: string;
  citizenId?: string;
}) {
  const passwordHash = await bcrypt.hash('password123', 10);
  const user = await prisma.user.upsert({
    where: { email: input.email },
    update: {
      fullName: input.fullName,
      tenantId: input.tenantId ?? null,
      status: 'ACTIVE'
    },
    create: {
      email: input.email,
      fullName: input.fullName,
      phoneNumber: null,
      passwordHash,
      tenantId: input.tenantId ?? null,
      status: 'ACTIVE'
    }
  });

  const existing = await prisma.userAccess.findFirst({
    where: { userId: user.id, roleId: input.roleId, tenantId: input.tenantId ?? null }
  });

  const accessData = {
    userId: user.id,
    roleId: input.roleId,
    tenantId: input.tenantId ?? null,
    provinceId: input.provinceId,
    cityId: input.cityId,
    districtId: input.districtId,
    villageId: input.villageId,
    rwId: input.rwId,
    rtId: input.rtId,
    citizenId: input.citizenId,
    isDefault: true
  };

  if (existing) {
    await prisma.userAccess.update({ where: { id: existing.id }, data: accessData });
  } else {
    await prisma.userAccess.create({ data: accessData });
  }

  return user;
}

async function main() {
  const roles = {
    superAdmin: await role('SUPER_ADMIN', 'Super Admin', 'Platform owner'),
    villageAdmin: await role('VILLAGE_ADMIN', 'Admin Kelurahan', 'Kelurahan tenant admin'),
    rwAdmin: await role('RW_ADMIN', 'Admin RW', 'RW level admin'),
    rtAdmin: await role('RT_ADMIN', 'Admin RT', 'RT level admin'),
    citizen: await role('CITIZEN', 'Warga', 'Citizen portal user')
  };

  const province = await prisma.province.upsert({
    where: { code: '32' },
    update: { name: 'Jawa Barat' },
    create: { code: '32', name: 'Jawa Barat' }
  });

  const city = await prisma.city.upsert({
    where: { code: '32.71' },
    update: { name: 'Kota Bogor', type: 'CITY', provinceId: province.id },
    create: { code: '32.71', name: 'Kota Bogor', type: 'CITY', provinceId: province.id }
  });

  const district = await prisma.district.upsert({
    where: { code: '32.71.06' },
    update: { name: 'Tanah Sareal', cityId: city.id },
    create: { code: '32.71.06', name: 'Tanah Sareal', cityId: city.id }
  });

  const village = await prisma.village.upsert({
    where: { code: '32.71.06.1003' },
    update: { name: 'Kedung Badak', type: 'KELURAHAN', districtId: district.id },
    create: { code: '32.71.06.1003', name: 'Kedung Badak', type: 'KELURAHAN', districtId: district.id }
  });

  const rw05 = await prisma.rW.upsert({
    where: { villageId_number: { villageId: village.id, number: '05' } },
    update: { name: 'RW 05' },
    create: { villageId: village.id, number: '05', name: 'RW 05' }
  });

  const rw06 = await prisma.rW.upsert({
    where: { villageId_number: { villageId: village.id, number: '06' } },
    update: { name: 'RW 06' },
    create: { villageId: village.id, number: '06', name: 'RW 06' }
  });

  const rt01 = await prisma.rT.upsert({
    where: { rwId_number: { rwId: rw05.id, number: '01' } },
    update: { name: 'RT 01' },
    create: { rwId: rw05.id, number: '01', name: 'RT 01' }
  });
  const rt02 = await prisma.rT.upsert({
    where: { rwId_number: { rwId: rw05.id, number: '02' } },
    update: { name: 'RT 02' },
    create: { rwId: rw05.id, number: '02', name: 'RT 02' }
  });
  const rt03 = await prisma.rT.upsert({
    where: { rwId_number: { rwId: rw05.id, number: '03' } },
    update: { name: 'RT 03' },
    create: { rwId: rw05.id, number: '03', name: 'RT 03' }
  });
  await prisma.rT.upsert({
    where: { rwId_number: { rwId: rw06.id, number: '01' } },
    update: { name: 'RT 01' },
    create: { rwId: rw06.id, number: '01', name: 'RT 01' }
  });
  await prisma.rT.upsert({
    where: { rwId_number: { rwId: rw06.id, number: '02' } },
    update: { name: 'RT 02' },
    create: { rwId: rw06.id, number: '02', name: 'RT 02' }
  });

  const tenant = await prisma.tenant.upsert({
    where: { slug: 'kedungbadak' },
    update: {
      name: 'Kelurahan Kedung Badak',
      domain: 'kedungbadak.wargasatset.test',
      status: 'ACTIVE',
      provinceId: province.id,
      cityId: city.id,
      districtId: district.id,
      villageId: village.id
    },
    create: {
      name: 'Kelurahan Kedung Badak',
      slug: 'kedungbadak',
      domain: 'kedungbadak.wargasatset.test',
      status: 'ACTIVE',
      provinceId: province.id,
      cityId: city.id,
      districtId: district.id,
      villageId: village.id
    }
  });

  await prisma.license.upsert({
    where: { licenseKey: 'WSS-KDB-2026-001' },
    update: {
      tenantId: tenant.id,
      packageName: 'PRO',
      status: 'ACTIVE',
      startDate: new Date('2026-01-01'),
      endDate: new Date('2026-12-31'),
      maxRW: 20,
      maxRT: 150,
      maxUsers: 20000
    },
    create: {
      tenantId: tenant.id,
      licenseKey: 'WSS-KDB-2026-001',
      packageName: 'PRO',
      status: 'ACTIVE',
      startDate: new Date('2026-01-01'),
      endDate: new Date('2026-12-31'),
      maxRW: 20,
      maxRT: 150,
      maxUsers: 20000
    }
  });

  await userWithAccess({
    email: 'superadmin@wargasatset.test',
    fullName: 'Super Admin WargaSatSet',
    roleId: roles.superAdmin.id,
    tenantId: null
  });

  await userWithAccess({
    email: 'villageadmin@wargasatset.test',
    fullName: 'Admin Kelurahan Kedung Badak',
    roleId: roles.villageAdmin.id,
    tenantId: tenant.id,
    provinceId: province.id,
    cityId: city.id,
    districtId: district.id,
    villageId: village.id
  });

  await userWithAccess({
    email: 'rwadmin@wargasatset.test',
    fullName: 'Admin RW 05',
    roleId: roles.rwAdmin.id,
    tenantId: tenant.id,
    provinceId: province.id,
    cityId: city.id,
    districtId: district.id,
    villageId: village.id,
    rwId: rw05.id
  });

  await userWithAccess({
    email: 'rtadmin@wargasatset.test',
    fullName: 'Admin RT 03 RW 05',
    roleId: roles.rtAdmin.id,
    tenantId: tenant.id,
    provinceId: province.id,
    cityId: city.id,
    districtId: district.id,
    villageId: village.id,
    rwId: rw05.id,
    rtId: rt03.id
  });

  const households = await Promise.all([
    prisma.household.upsert({
      where: { tenantId_familyCardNumber: { tenantId: tenant.id, familyCardNumber: '3271060100010001' } },
      update: { address: 'Jl. Sat Set No. 10', houseNumber: '10', block: 'A', occupancyStatus: 'OWNED' },
      create: {
        tenantId: tenant.id,
        familyCardNumber: '3271060100010001',
        rtId: rt03.id,
        rwId: rw05.id,
        villageId: village.id,
        address: 'Jl. Sat Set No. 10',
        houseNumber: '10',
        block: 'A',
        occupancyStatus: 'OWNED'
      }
    }),
    prisma.household.upsert({
      where: { tenantId_familyCardNumber: { tenantId: tenant.id, familyCardNumber: '3271060100010002' } },
      update: { address: 'Jl. Sat Set No. 11', houseNumber: '11', block: 'A', occupancyStatus: 'RENTED' },
      create: {
        tenantId: tenant.id,
        familyCardNumber: '3271060100010002',
        rtId: rt03.id,
        rwId: rw05.id,
        villageId: village.id,
        address: 'Jl. Sat Set No. 11',
        houseNumber: '11',
        block: 'A',
        occupancyStatus: 'RENTED'
      }
    }),
    prisma.household.upsert({
      where: { tenantId_familyCardNumber: { tenantId: tenant.id, familyCardNumber: '3271060100010003' } },
      update: { address: 'Jl. Sat Set No. 5', houseNumber: '5', block: 'B', occupancyStatus: 'OWNED' },
      create: {
        tenantId: tenant.id,
        familyCardNumber: '3271060100010003',
        rtId: rt03.id,
        rwId: rw05.id,
        villageId: village.id,
        address: 'Jl. Sat Set No. 5',
        houseNumber: '5',
        block: 'B',
        occupancyStatus: 'OWNED'
      }
    })
  ]);

  const citizenUser = await userWithAccess({
    email: 'warga@wargasatset.test',
    fullName: 'Budi Santoso',
    roleId: roles.citizen.id,
    tenantId: tenant.id,
    provinceId: province.id,
    cityId: city.id,
    districtId: district.id,
    villageId: village.id,
    rwId: rw05.id,
    rtId: rt03.id
  });

  const sampleCitizens = [
    {
      fullName: 'Budi Santoso',
      nik: '3271060101800001',
      familyCardNumber: '3271060100010001',
      birthPlace: 'Bogor',
      birthDate: new Date('1980-01-01'),
      gender: 'MALE',
      householdId: households[0].id,
      isFamilyHead: true,
      userId: citizenUser.id,
      address: 'Jl. Sat Set No. 10',
      houseNumber: '10',
      block: 'A'
    },
    {
      fullName: 'Siti Aminah',
      nik: '3271064103820002',
      familyCardNumber: '3271060100010001',
      birthPlace: 'Bogor',
      birthDate: new Date('1982-03-01'),
      gender: 'FEMALE',
      householdId: households[0].id,
      isFamilyHead: false,
      userId: undefined,
      address: 'Jl. Sat Set No. 10',
      houseNumber: '10',
      block: 'A'
    },
    {
      fullName: 'Andi Pratama',
      nik: '3271060202900003',
      familyCardNumber: '3271060100010002',
      birthPlace: 'Bandung',
      birthDate: new Date('1990-02-02'),
      gender: 'MALE',
      householdId: households[1].id,
      isFamilyHead: true,
      userId: undefined,
      address: 'Jl. Sat Set No. 11',
      houseNumber: '11',
      block: 'A'
    },
    {
      fullName: 'Dewi Lestari',
      nik: '3271064505910004',
      familyCardNumber: '3271060100010003',
      birthPlace: 'Bogor',
      birthDate: new Date('1991-05-05'),
      gender: 'FEMALE',
      householdId: households[2].id,
      isFamilyHead: true,
      userId: undefined,
      address: 'Jl. Sat Set No. 5',
      houseNumber: '5',
      block: 'B'
    }
  ];

  const citizens: any[] = [];
  for (const item of sampleCitizens) {
    const citizen = await prisma.citizen.upsert({
      where: { tenantId_nik: { tenantId: tenant.id, nik: item.nik } },
      update: {
        userId: item.userId,
        householdId: item.householdId,
        fullName: item.fullName,
        birthPlace: item.birthPlace,
        birthDate: item.birthDate,
        status: 'ACTIVE'
      },
      create: {
        tenantId: tenant.id,
        userId: item.userId,
        householdId: item.householdId,
        fullName: item.fullName,
        nik: item.nik,
        familyCardNumber: item.familyCardNumber,
        birthPlace: item.birthPlace,
        birthDate: item.birthDate,
        gender: item.gender as never,
        citizenStatus: 'PERMANENT',
        isFamilyHead: item.isFamilyHead,
        provinceId: province.id,
        cityId: city.id,
        districtId: district.id,
        villageId: village.id,
        rwId: rw05.id,
        rtId: rt03.id,
        status: 'ACTIVE',
        address: item.address,
        houseNumber: item.houseNumber,
        block: item.block
      }
    });
    citizens.push(citizen);
  }

  await prisma.userAccess.updateMany({
    where: { userId: citizenUser.id },
    data: { citizenId: citizens[0].id }
  });

  for (const household of households) {
    const head = citizens.find((citizen) => citizen.householdId === household.id && citizen.isFamilyHead);
    if (head) {
      await prisma.household.update({ where: { id: household.id }, data: { familyHeadCitizenId: head.id } });
    }
  }

  for (const house of [
    { block: 'A', houseNumber: '10', address: 'Jl. Sat Set No. 10', ownerName: 'Budi Santoso', currentOccupantName: 'Budi Santoso', occupantCount: 2, status: 'OWNED' },
    { block: 'A', houseNumber: '11', address: 'Jl. Sat Set No. 11', ownerName: 'H. Rahmat', currentOccupantName: 'Andi Pratama', occupantCount: 1, status: 'RENTED' },
    { block: 'B', houseNumber: '05', address: 'Jl. Sat Set No. 5', ownerName: 'Dewi Lestari', currentOccupantName: 'Dewi Lestari', occupantCount: 1, status: 'OCCUPIED' },
    { block: 'C', houseNumber: '01', address: 'Jl. Sat Set No. 1', ownerName: null, currentOccupantName: null, occupantCount: 0, status: 'EMPTY' }
  ]) {
    const existing = await prisma.house.findFirst({ where: { tenantId: tenant.id, rtId: rt03.id, block: house.block, houseNumber: house.houseNumber } });
    if (existing) {
      await prisma.house.update({ where: { id: existing.id }, data: house as never });
    } else {
      await prisma.house.create({
        data: { tenantId: tenant.id, rtId: rt03.id, rwId: rw05.id, villageId: village.id, ...house } as never
      });
    }
  }

  const decree = await prisma.organizationDecree.upsert({
    where: { id: 'seed-sk-rt03-rw05' },
    update: {
      tenantId: tenant.id,
      rtId: rt03.id,
      rwId: rw05.id,
      decreeNumber: 'SK-RT03-RW05-2026',
      title: 'SK Pengurus RT 03 RW 05',
      issuedBy: 'Kelurahan Kedung Badak',
      decreeDate: new Date('2026-01-01'),
      periodStart: new Date('2026-01-01'),
      periodEnd: new Date('2028-12-31'),
      status: 'ACTIVE'
    },
    create: {
      id: 'seed-sk-rt03-rw05',
      tenantId: tenant.id,
      rtId: rt03.id,
      rwId: rw05.id,
      decreeNumber: 'SK-RT03-RW05-2026',
      title: 'SK Pengurus RT 03 RW 05',
      issuedBy: 'Kelurahan Kedung Badak',
      decreeDate: new Date('2026-01-01'),
      periodStart: new Date('2026-01-01'),
      periodEnd: new Date('2028-12-31'),
      status: 'ACTIVE'
    }
  });

  const structure = await prisma.organizationStructure.upsert({
    where: { id: 'seed-structure-rt03-rw05' },
    update: {
      tenantId: tenant.id,
      rtId: rt03.id,
      rwId: rw05.id,
      decreeId: decree.id,
      name: 'Struktur Pengurus RT 03 RW 05',
      periodStart: new Date('2026-01-01'),
      periodEnd: new Date('2028-12-31'),
      status: 'ACTIVE'
    },
    create: {
      id: 'seed-structure-rt03-rw05',
      tenantId: tenant.id,
      rtId: rt03.id,
      rwId: rw05.id,
      decreeId: decree.id,
      name: 'Struktur Pengurus RT 03 RW 05',
      periodStart: new Date('2026-01-01'),
      periodEnd: new Date('2028-12-31'),
      status: 'ACTIVE'
    }
  });

  for (const member of [
    { fullName: 'Pak Joko', position: 'Ketua RT', memberType: 'MANAGEMENT', monthlySalary: null },
    { fullName: 'Bu Rina', position: 'Sekretaris', memberType: 'MANAGEMENT', monthlySalary: null },
    { fullName: 'Pak Agus', position: 'Bendahara', memberType: 'MANAGEMENT', monthlySalary: null },
    { fullName: 'Pak Dedi', position: 'PIC Keamanan', memberType: 'SECURITY', monthlySalary: null },
    { fullName: 'Bu Maya', position: 'PIC Kebersihan', memberType: 'CLEANING', monthlySalary: null },
    { fullName: 'Satpam Asep', position: 'Satpam', memberType: 'SECURITY', monthlySalary: 1500000 },
    { fullName: 'Satpam Ujang', position: 'Satpam', memberType: 'SECURITY', monthlySalary: 1500000 },
    { fullName: 'Pak Yanto', position: 'Petugas Kebersihan', memberType: 'CLEANING', monthlySalary: 1000000 }
  ]) {
    const existing = await prisma.organizationMember.findFirst({
      where: { tenantId: tenant.id, organizationStructureId: structure.id, fullName: member.fullName, position: member.position }
    });
    const data: any = {
      tenantId: tenant.id,
      organizationStructureId: structure.id,
      fullName: member.fullName,
      position: member.position,
      memberType: member.memberType as never,
      monthlySalary: member.monthlySalary,
      status: 'ACTIVE'
    };
    if (existing) {
      await prisma.organizationMember.update({ where: { id: existing.id }, data });
    } else {
      await prisma.organizationMember.create({ data });
    }
  }

  const dueTypes: any[] = [];
  for (const item of [
    { name: 'Iuran Keamanan', defaultAmount: 50000 },
    { name: 'Iuran Kebersihan', defaultAmount: 30000 },
    { name: 'Iuran Kas RT', defaultAmount: 20000 }
  ]) {
    const existing = await prisma.dueType.findFirst({ where: { tenantId: tenant.id, rtId: rt03.id, name: item.name } });
    dueTypes.push(
      existing
        ? await prisma.dueType.update({ where: { id: existing.id }, data: { defaultAmount: item.defaultAmount, billingCycle: 'MONTHLY', isActive: true } })
        : await prisma.dueType.create({
            data: { tenantId: tenant.id, rtId: rt03.id, name: item.name, defaultAmount: item.defaultAmount, billingCycle: 'MONTHLY', isActive: true }
          })
    );
  }

  const now = new Date();
  const periodMonth = now.getMonth() + 1;
  const periodYear = now.getFullYear();
  for (const dueType of dueTypes) {
    for (const household of households) {
      const existing = await prisma.dueBill.findFirst({
        where: {
          tenantId: tenant.id,
          dueTypeId: dueType.id,
          householdId: household.id,
          periodMonth,
          periodYear
        }
      });
      if (existing) {
        await prisma.dueBill.update({ where: { id: existing.id }, data: { amount: dueType.defaultAmount, status: 'UNPAID' } });
      } else {
        await prisma.dueBill.create({
          data: {
            tenantId: tenant.id,
            dueTypeId: dueType.id,
            householdId: household.id,
            amount: dueType.defaultAmount,
            periodMonth,
            periodYear,
            rtId: rt03.id,
            status: 'UNPAID'
          }
        });
      }
    }
  }

  const incomeCategory = await prisma.cashCategory.upsert({
    where: { tenantId_name_type: { tenantId: tenant.id, name: 'Iuran Warga', type: 'INCOME' } },
    update: { isActive: true },
    create: { tenantId: tenant.id, name: 'Iuran Warga', type: 'INCOME', isActive: true }
  });
  for (const name of ['Donasi', 'Bantuan']) {
    await prisma.cashCategory.upsert({
      where: { tenantId_name_type: { tenantId: tenant.id, name, type: 'INCOME' } },
      update: { isActive: true },
      create: { tenantId: tenant.id, name, type: 'INCOME', isActive: true }
    });
  }
  const expenseCategory = await prisma.cashCategory.upsert({
    where: { tenantId_name_type: { tenantId: tenant.id, name: 'Gaji Satpam', type: 'EXPENSE' } },
    update: { isActive: true },
    create: { tenantId: tenant.id, name: 'Gaji Satpam', type: 'EXPENSE', isActive: true }
  });
  for (const name of ['Biaya Kebersihan', 'Operasional RT', 'Perbaikan Fasilitas', 'Konsumsi Rapat']) {
    await prisma.cashCategory.upsert({
      where: { tenantId_name_type: { tenantId: tenant.id, name, type: 'EXPENSE' } },
      update: { isActive: true },
      create: { tenantId: tenant.id, name, type: 'EXPENSE', isActive: true }
    });
  }

  const rtAdmin = await prisma.user.findUniqueOrThrow({ where: { email: 'rtadmin@wargasatset.test' } });
  for (const tx of [
    { transactionType: 'INCOME', categoryId: incomeCategory.id, amount: 300000, description: 'Pembayaran iuran warga bulan ini' },
    { transactionType: 'EXPENSE', categoryId: expenseCategory.id, amount: 1500000, description: 'Gaji satpam bulan ini' }
  ]) {
    const existing = await prisma.cashTransaction.findFirst({ where: { tenantId: tenant.id, description: tx.description } });
    const data = {
      tenantId: tenant.id,
      rtId: rt03.id,
      rwId: rw05.id,
      transactionType: tx.transactionType as never,
      categoryId: tx.categoryId,
      amount: tx.amount,
      transactionDate: now,
      description: tx.description,
      recordedByUserId: rtAdmin.id
    };
    if (existing) {
      await prisma.cashTransaction.update({ where: { id: existing.id }, data });
    } else {
      await prisma.cashTransaction.create({ data });
    }
  }

  const reportCategories = [
    ['Ketertiban & Keamanan', 'SECURITY'],
    ['Darurat', 'EMERGENCY'],
    ['Kebersihan & Lingkungan', 'ENVIRONMENT'],
    ['Fasilitas Umum', 'PUBLIC_FACILITY'],
    ['Lainnya', 'OTHER']
  ];
  for (const [name, reportType] of reportCategories) {
    const existing = await prisma.reportCategory.findFirst({ where: { tenantId: tenant.id, name } });
    if (existing) {
      await prisma.reportCategory.update({ where: { id: existing.id }, data: { reportType: reportType as never, isActive: true } });
    } else {
      await prisma.reportCategory.create({ data: { tenantId: tenant.id, name, reportType: reportType as never, isActive: true } });
    }
  }

  for (const announcement of [
    { title: 'Jadwal Rapat Warga', content: 'Rapat warga RT 03 dilaksanakan Sabtu malam.', targetLevel: 'RT' },
    { title: 'Kerja Bakti Minggu Ini', content: 'Kerja bakti dimulai pukul 07.00 WIB.', targetLevel: 'RT' },
    { title: 'Pengumuman Iuran Bulanan', content: 'Mohon iuran bulanan diselesaikan sebelum tanggal 10.', targetLevel: 'RT' }
  ]) {
    const existing = await prisma.announcement.findFirst({ where: { tenantId: tenant.id, title: announcement.title } });
    const data = {
      tenantId: tenant.id,
      ...announcement,
      targetLevel: announcement.targetLevel as never,
      rtId: rt03.id,
      rwId: rw05.id,
      villageId: village.id,
      createdByUserId: rtAdmin.id,
      publishedAt: now
    };
    if (existing) {
      await prisma.announcement.update({ where: { id: existing.id }, data });
    } else {
      await prisma.announcement.create({ data });
    }
  }

  for (const item of [
    { code: 'PENG-RT-RW', name: 'Surat Pengantar RT/RW', aliases: [] },
    { code: 'DOM', name: 'Surat Keterangan Domisili', aliases: ['Surat Domisili'] },
    { code: 'KET-USAHA', name: 'Surat Keterangan Usaha', aliases: [] },
    { code: 'SKTM', name: 'Surat Keterangan Tidak Mampu', aliases: [] },
    { code: 'PENG-SKCK', name: 'Surat Pengantar SKCK', aliases: [] },
    { code: 'PINDAH-DATANG', name: 'Surat Pindah/Datang', aliases: [] },
    { code: 'KEMATIAN-KELAHIRAN', name: 'Surat Kematian/Kelahiran', aliases: [] }
  ]) {
    const existing = await prisma.letterType.findFirst({
      where: { tenantId: tenant.id, name: { in: [item.name, ...item.aliases] } }
    });
    if (existing) {
      await prisma.letterType.update({ where: { id: existing.id }, data: { code: item.code, name: item.name, isActive: true } });
    } else {
      await prisma.letterType.create({ data: { tenantId: tenant.id, code: item.code, name: item.name, isActive: true } });
    }
  }

  await prisma.letterSignerProfile.upsert({
    where: { tenantId_rtId: { tenantId: tenant.id, rtId: rt03.id } },
    update: {
      userId: rtAdmin.id,
      fullName: 'Pak Joko',
      position: 'Ketua RT',
      isActive: true
    },
    create: {
      tenantId: tenant.id,
      rtId: rt03.id,
      userId: rtAdmin.id,
      fullName: 'Pak Joko',
      position: 'Ketua RT',
      verificationToken: 'seed-signature-rt03-rw05',
      isActive: true
    }
  });

  console.info('Seed completed for WargaSatSet.');
  console.info('Default password for all sample accounts: password123');
  void rt01;
  void rt02;
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
