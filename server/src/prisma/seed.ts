import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seed...");

  // Create users
  const admin = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: {
      email: "admin@example.com",
      password: await bcrypt.hash("password123", 10),
      firstName: "Admin",
      lastName: "User",
      role: Role.SUPER_ADMIN,
      active: true,
    },
  });

  const student1 = await prisma.user.upsert({
    where: { email: "student1@example.com" },
    update: {},
    create: {
      email: "student1@example.com",
      password: await bcrypt.hash("password123", 10),
      firstName: "John",
      lastName: "Doe",
      role: Role.STUDENT,
      active: true,
    },
  });

  const student2 = await prisma.user.upsert({
    where: { email: "student2@example.com" },
    update: {},
    create: {
      email: "student2@example.com",
      password: await bcrypt.hash("password123", 10),
      firstName: "Jane",
      lastName: "Smith",
      role: Role.STUDENT,
      active: true,
    },
  });

  const parent1 = await prisma.user.upsert({
    where: { email: "parent1@example.com" },
    update: {},
    create: {
      email: "parent1@example.com",
      password: await bcrypt.hash("password123", 10),
      firstName: "Robert",
      lastName: "Doe",
      role: Role.PARENT,
      active: true,
    },
  });

  const counselor1 = await prisma.user.upsert({
    where: { email: "counselor1@example.com" },
    update: {},
    create: {
      email: "counselor1@example.com",
      password: await bcrypt.hash("password123", 10),
      firstName: "Dr. Sarah",
      lastName: "Johnson",
      role: Role.COUNSELOR,
      active: true,
    },
  });

  const schoolAdmin = await prisma.user.upsert({
    where: { email: "schooladmin@example.com" },
    update: {},
    create: {
      email: "schooladmin@example.com",
      password: await bcrypt.hash("password123", 10),
      firstName: "Principal",
      lastName: "Smith",
      role: Role.SCHOOL_ADMIN,
      active: true,
    },
  });

  console.log("✓ Users created");

  // Create schools
  const school1 = await prisma.school.upsert({
    where: { id: "school_001" },
    update: {},
    create: {
      id: "school_001",
      name: "ABC High School",
      address: "123 Main Street",
      city: "Delhi",
      state: "Delhi",
      pincode: "110001",
      phone: "011-2345-6789",
      email: "info@abc-school.com",
      principalName: "Dr. Smith",
      studentCount: 500,
      classesCount: 20,
    },
  });

  console.log("✓ Schools created");

  // Create parent relationships
  await prisma.parent.upsert({
    where: { userId: parent1.id },
    update: {},
    create: {
      userId: parent1.id,
    },
  });

  console.log("✓ Parent relationships created");

  // Create students
  const student1Record = await prisma.student.upsert({
    where: { userId: student1.id },
    update: {},
    create: {
      userId: student1.id,
      schoolId: school1.id,
      rollNo: "001",
      className: "10",
      section: "A",
    },
  });

  const student2Record = await prisma.student.upsert({
    where: { userId: student2.id },
    update: {},
    create: {
      userId: student2.id,
      schoolId: school1.id,
      rollNo: "002",
      className: "10",
      section: "B",
    },
  });

  console.log("✓ Students created");

  // Create student-parent links
  await prisma.studentParent.upsert({
    where: {
      studentId_parentId: {
        studentId: student1Record.id,
        parentId: parent1.id,
      },
    },
    update: {},
    create: {
      studentId: student1Record.id,
      parentId: parent1.id,
    },
  });

  console.log("✓ Student-parent links created");

  // Create counselor relationship
  await prisma.counselor.upsert({
    where: { userId: counselor1.id },
    update: {},
    create: {
      userId: counselor1.id,
      schoolId: school1.id,
      specialty: "Academic Counseling",
    },
  });

  console.log("✓ Counselors created");

  // Create school admin relationship
  await prisma.schoolAdmin.upsert({
    where: { userId: schoolAdmin.id },
    update: {},
    create: {
      userId: schoolAdmin.id,
      schoolId: school1.id,
    },
  });

  console.log("✓ School admin relationships created");

  // Create performance records
  for (let i = 0; i < 5; i++) {
    await prisma.performanceRecord.create({
      data: {
        studentId: student1Record.id,
        userId: student1.id,
        schoolId: school1.id,
        subject: ["Mathematics", "English", "Science", "History", "Geography"][i],
        marks: Math.floor(Math.random() * 40) + 60,
        totalMarks: 100,
        percentage: Math.floor(Math.random() * 40) + 60,
        examType: "Mid Term",
        examDate: new Date(Date.now() - i * 7 * 24 * 60 * 60 * 1000),
      },
    });
  }

  console.log("✓ Performance records created");

  // Create behavior records
  await prisma.behaviorRecord.create({
    data: {
      studentId: student1Record.id,
      userId: student1.id,
      schoolId: school1.id,
      tag: "Participation",
      severity: "Positive",
      description: "Active participation in class discussion",
      incidentDate: new Date(),
    },
  });

  await prisma.behaviorRecord.create({
    data: {
      studentId: student1Record.id,
      userId: student1.id,
      schoolId: school1.id,
      tag: "Attendance",
      severity: "Warning",
      description: "Low attendance this week",
      incidentDate: new Date(),
    },
  });

  console.log("✓ Behavior records created");

  // Create skill tests
  await prisma.skillTest.create({
    data: {
      studentId: student1Record.id,
      userId: student1.id,
      skillName: "Problem Solving",
      category: "Cognitive",
      score: 85,
      totalScore: 100,
      level: "Advanced",
      testDate: new Date(),
    },
  });

  console.log("✓ Skill tests created");

  // Create guidance records
  await prisma.guidance.create({
    data: {
      studentId: student1Record.id,
      userId: student1.id,
      counselorId: counselor1.id,
      type: "Academic",
      description: "Focus on mathematics preparation",
      notes: "Student showed good progress in last semester",
      status: "completed",
      scheduledDate: new Date(),
      completedDate: new Date(),
    },
  });

  console.log("✓ Guidance records created");

  // Create subscription
  await prisma.subscription.upsert({
    where: { userId: student1.id },
    update: {},
    create: {
      userId: student1.id,
      tier: "premium",
      status: "active",
      startDate: new Date(),
      endDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
    },
  });

  console.log("✓ Subscriptions created");

  console.log("✅ Database seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
