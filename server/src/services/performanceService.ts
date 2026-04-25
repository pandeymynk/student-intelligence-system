import prisma from "../../prisma";
import { NotFoundError, ValidationError } from "../middleware/errorHandler";
import logger from "../utils/logger";
import * as csv from "csv-parser";
import { Readable } from "stream";

export class PerformanceService {
  async record(
    studentId: string,
    schoolId: string,
    subject: string,
    marks: number,
    totalMarks: number = 100,
    examType: string = "Unit Test",
    examDate: Date,
  ) {
    // Validate marks
    if (marks < 0 || marks > totalMarks) {
      throw new ValidationError(`Marks must be between 0 and ${totalMarks}`);
    }

    const percentage = (marks / totalMarks) * 100;

    const record = await prisma.performanceRecord.create({
      data: {
        studentId,
        schoolId,
        subject,
        marks,
        totalMarks,
        percentage,
        examType,
        examDate,
      },
    });

    logger.info(
      `Performance record created: ${studentId} - ${subject} - ${marks}/${totalMarks}`,
    );
    return record;
  }

  async getHistory(studentId: string, limit: number = 50, offset: number = 0) {
    const records = await prisma.performanceRecord.findMany({
      where: { studentId },
      skip: offset,
      take: limit,
      orderBy: { examDate: "desc" },
    });

    const total = await prisma.performanceRecord.count({
      where: { studentId },
    });

    return { records, total, limit, offset };
  }

  async getBySubject(studentId: string, subject: string) {
    const records = await prisma.performanceRecord.findMany({
      where: { studentId, subject },
      orderBy: { examDate: "desc" },
    });

    if (records.length === 0) {
      throw new NotFoundError(`No records found for subject ${subject}`);
    }

    return records;
  }

  async getSubjectTrend(studentId: string, subject: string) {
    const records = await prisma.performanceRecord.findMany({
      where: { studentId, subject },
      orderBy: { examDate: "asc" },
      select: { percentage: true, examDate: true },
    });

    const trend = {
      subject,
      recordCount: records.length,
      latest:
        records.length > 0 ? records[records.length - 1].percentage : null,
      average:
        records.length > 0
      ? (
          records.reduce((sum, r) => sum + r.percentage, 0) / records.length
        ).toFixed(2)
      : null,
      trend: "stable" as "stable" | "improving" | "declining",
      history: records,
    };

    if (records.length >= 2) {
      const first = records[0].percentage;
      const last = records[records.length - 1].percentage;
      if (last > first + 10) {
        trend.trend = "improving" as const;
      } else if (last < first - 10) {
        trend.trend = "declining" as const;
      }
    }

    return trend;
  }

  async bulkImportCSV(schoolId: string, csvContent: string) {
    const results = {
      created: 0,
      failed: 0,
      errors: [] as string[],
    };

    const lines = csvContent.split("\n").filter((line) => line.trim());

    for (let i = 1; i < lines.length; i++) {
      // Skip header
      try {
        // Expected CSV format: email,subject,marks,totalMarks,examType,examDate
        const [email, subject, marks, totalMarks, examType, examDate] =
          lines[i].split(",");

        if (!email || !subject || !marks) {
          results.errors.push(`Line ${i + 1}: Missing required fields`);
          results.failed++;
          continue;
        }

        // Find student by email
        const user = await prisma.user.findUnique({
          where: { email: email.trim() },
        });
        if (!user) {
          results.errors.push(`Line ${i + 1}: Student email not found`);
          results.failed++;
          continue;
        }

        const student = await prisma.student.findUnique({
          where: { userId: user.id },
        });
        if (!student || student.schoolId !== schoolId) {
          results.errors.push(`Line ${i + 1}: Student not in this school`);
          results.failed++;
          continue;
        }

        // Create record
        await this.record(
          student.id,
          schoolId,
          subject.trim(),
          parseFloat(marks),
          parseFloat(totalMarks) || 100,
          examType?.trim() || "Unit Test",
          new Date(examDate?.trim() || new Date()),
        );

        results.created++;
      } catch (error) {
        results.errors.push(`Line ${i + 1}: ${(error as any).message}`);
        results.failed++;
      }
    }

    logger.info(
      `Bulk marks import for school ${schoolId}: ${results.created} created, ${results.failed} failed`,
    );
    return results;
  }

  async getComparisonStats(schoolId: string, subject?: string) {
    const where: any = { schoolId };
    if (subject) where.subject = subject;

    const records = await prisma.performanceRecord.findMany({
      where,
      select: { percentage: true, subject: true },
    });

    const stats = records.reduce(
      (acc, record) => {
        if (!acc[record.subject]) {
          acc[record.subject] = {
            scores: [],
            count: 0,
            avg: 0,
            min: 100,
            max: 0,
          };
        }

        acc[record.subject].scores.push(record.percentage);
        acc[record.subject].count++;
        acc[record.subject].avg += record.percentage;
        acc[record.subject].min = Math.min(
          acc[record.subject].min,
          record.percentage,
        );
        acc[record.subject].max = Math.max(
          acc[record.subject].max,
          record.percentage,
        );

        return acc;
      },
      {} as Record<
        string,
        {
          scores: number[];
          count: number;
          avg: number;
          min: number;
          max: number;
        }
      >,
    );

    // Finalize averages
    Object.keys(stats).forEach((s) => {
      stats[s].avg = parseFloat((stats[s].avg / stats[s].count).toFixed(2));
      delete (stats[s] as any).scores;
    });

    return stats;
  }
}

export const performanceService = new PerformanceService();
export default performanceService;
