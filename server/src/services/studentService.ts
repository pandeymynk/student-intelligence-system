import prisma from "../../prisma";
import { NotFoundError, ValidationError } from "../middleware/errorHandler";
import logger from "../utils/logger";

export class StudentService {
  async create(
    schoolId: string,
    userId: string,
    grade: string,
    stream: string,
    parentId?: string,
    rollNumber?: string,
  ) {
    // Validate student doesn't already exist for this user
    const existingStudent = await prisma.student.findUnique({
      where: { userId },
    });

    if (existingStudent) {
      throw new ValidationError("User already enrolled as a student");
    }

    const student = await prisma.student.create({
      data: {
        userId,
        schoolId,
        grade,
        stream,
        parentId,
        rollNumber,
      },
      include: {
        user: { select: { id: true, email: true, phone: true, role: true } },
        school: { select: { id: true, name: true, city: true } },
      },
    });

    logger.info(`Student created: ${student.id}`);
    return student;
  }

  async getById(studentId: string) {
    const student = await prisma.student.findUnique({
      where: { id: studentId },
      include: {
        user: { select: { id: true, email: true, firstName: true, lastName: true } },
        school: { select: { id: true, name: true, city: true } },
        parentLinks: {
          select: {
            parent: { select: { user: { select: { firstName: true, lastName: true, email: true } } } }
          }
        },
        performanceRecords: {
          take: 30,
          orderBy: { examDate: "desc" },
          select: {
            id: true,
            subject: true,
            marks: true,
            percentage: true,
            examType: true,
            examDate: true,
          },
        },
        behaviorRecords: {
          take: 10,
          orderBy: { incidentDate: "desc" },
        },
        skillTests: {
          take: 5,
          orderBy: { testDate: "desc" },
        },
        guidances: {
          take: 5,
          orderBy: { createdAt: "desc" },
        },
      },
    });

    if (!student) {
      throw new NotFoundError("Student not found");
    }

    return student;
  }

  async getBySchool(schoolId: string, limit = 100, offset = 0) {
    const students = await prisma.student.findMany({
      where: { schoolId },
      include: {
        user: { select: { email: true, phone: true } },
        performanceRecords: { take: 5, orderBy: { examDate: "desc" } },
      },
      skip: offset,
      take: limit,
      orderBy: { createdAt: "desc" },
    });

    const total = await prisma.student.count({ where: { schoolId } });

    return { students, total, limit, offset };
  }

  async bulkCreate(
    schoolId: string,
    students: Array<{
      email: string;
      name: string;
      grade: string;
      stream: string;
      rollNumber?: string;
      parentEmail?: string;
    }>,
  ) {
    const results = {
      created: 0,
      failed: 0,
      errors: [] as string[],
    };

    for (const studentData of students) {
      try {
        // Check if user exists
        let user = await prisma.user.findUnique({
          where: { email: studentData.email },
        });

        // Create user if doesn't exist
        if (!user) {
          user = await prisma.user.create({
            data: {
              email: studentData.email,
              passwordHash: "temporary", // Will be set on first login
              role: "STUDENT",
            },
          });
        }

        // Find or create parent
        let parentId: string | undefined;
        if (studentData.parentEmail) {
          let parent = await prisma.user.findUnique({
            where: { email: studentData.parentEmail },
          });

          if (!parent) {
            parent = await prisma.user.create({
              data: {
                email: studentData.parentEmail,
                passwordHash: "temporary",
                role: "PARENT",
              },
            });
          }

          const parentRec = await prisma.parent.findFirst({
            where: { userId: parent.id },
          });

          parentId = parentRec?.id;
        }

        // Create student
        await prisma.student.create({
          data: {
            userId: user.id,
            schoolId,
            grade: studentData.grade,
            stream: studentData.stream,
            rollNumber: studentData.rollNumber,
            parentId,
          },
        });

        results.created++;
      } catch (error) {
        results.failed++;
        results.errors.push(`${studentData.email}: ${(error as any).message}`);
      }
    }

    logger.info(
      `Bulk student creation: ${results.created} created, ${results.failed} failed`,
    );
    return results;
  }

  async update(
    studentId: string,
    data: { grade?: string; stream?: string; parentId?: string },
  ) {
    const updated = await prisma.student.update({
      where: { id: studentId },
      data,
      include: { user: { select: { email: true } } },
    });

    logger.info(`Student updated: ${studentId}`);
    return updated;
  }

  async delete(studentId: string) {
    const student = await prisma.student.delete({
      where: { id: studentId },
    });

    logger.info(`Student deleted: ${studentId}`);
    return student;
  }

  async getStudentProfile(studentId: string) {
    const student = await this.getById(studentId);

    // Calculate summary statistics
    const averageMarks =
      student.performanceRecords.length > 0
        ? (
            student.performanceRecords.reduce(
              (sum, r) => sum + r.percentage,
              0,
            ) / student.performanceRecords.length
          ).toFixed(2)
        : 0;

    const subjectAverages: Record<string, number[]> = {};
    student.performanceRecords.forEach((record) => {
      if (!subjectAverages[record.subject]) {
        subjectAverages[record.subject] = [];
      }
      subjectAverages[record.subject].push(record.percentage);
    });

    const subjectSummary = Object.entries(subjectAverages).map(
      ([subject, marks]) => ({
        subject,
        average: (marks.reduce((a, b) => a + b, 0) / marks.length).toFixed(2),
        latest: marks[0],
        trend:
          marks.length > 1
            ? marks[0] - marks[marks.length - 1] > 0
              ? "up"
              : "down"
            : "stable",
      }),
    );

    return {
      ...student,
      summary: {
        averageMarks,
        subjectCount: Object.keys(subjectAverages).length,
        recentMarksCount: student.performanceRecords.length,
        subjectSummary,
      },
    };
  }
}

export const studentService = new StudentService();
export default studentService;
