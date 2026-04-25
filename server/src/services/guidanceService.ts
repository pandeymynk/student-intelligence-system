import prisma from "../../prisma";
import aiClient from "../utils/aiClient";
import { studentService } from "./studentService";
import { performanceService } from "./performanceService";
import { behaviorService } from "./behaviorService";
import { NotFoundError } from "../middleware/errorHandler";
import logger from "../utils/logger";

export class GuidanceService {
  async generateGuidance(studentId: string) {
    try {
      // Fetch student with all necessary data
      const student = await prisma.student.findUnique({
        where: { id: studentId },
        include: {
          performanceRecords: { orderBy: { examDate: "desc" } },
          behaviorRecords: { select: { tag: true, severity: true } },
          skillTests: { select: { score: true } },
        },
      });

      if (!student) {
        throw new NotFoundError("Student not found");
      }

      // Prepare data for AI analysis
      const marks = student.performanceRecords
        .map((p) => p.percentage)
        .slice(0, 30);
      const avgAttendance = 85; // Simplified - would calculate from actual attendance table
      const behaviorTags = student.behaviorRecords.map((b) => b.tag);
      const skillScores = student.skillTests.map((t) => t.score);

      // Call AI service
      const guidance = await aiClient.analyzeStudent({
        student_id: studentId,
        marks: marks.length > 0 ? marks : [70], // Fallback
        attendance: avgAttendance,
        behavior_tags: behaviorTags,
        skill_test_scores: skillScores,
      });

      logger.info(`AI guidance generated for student ${studentId}`);

      // Store guidance log
      const guidanceLog = await prisma.guidanceLog.create({
        data: {
          studentId,
          guidanceType: "Comprehensive Analysis",
          actionTaken: guidance.next_actions.join("; "),
          aiReasoning: guidance as any,
        },
      });

      return {
        ...guidance,
        logId: guidanceLog.id,
      };
    } catch (error) {
      logger.error(
        `Guidance generation failed for student ${studentId}:`,
        error,
      );
      throw error;
    }
  }

  async getGuidanceHistory(
    studentId: string,
    limit: number = 20,
    offset: number = 0,
  ) {
    const logs = await prisma.guidanceLog.findMany({
      where: { studentId },
      skip: offset,
      take: limit,
      orderBy: { createdAt: "desc" },
    });

    const total = await prisma.guidanceLog.count({ where: { studentId } });

    return { logs, total, limit, offset };
  }

  async getLatestGuidance(studentId: string) {
    const latest = await prisma.guidanceLog.findFirst({
      where: { studentId },
      orderBy: { createdAt: "desc" },
    });

    if (!latest) {
      throw new NotFoundError("No guidance found for this student");
    }

    return latest;
  }

  async getNextActions(studentId: string) {
    try {
      const latest = await this.getLatestGuidance(studentId);
      const reasoning = latest.aiReasoning as any;
      return reasoning.next_actions || [];
    } catch {
      // If no guidance exists, generate it
      const guidance = await this.generateGuidance(studentId);
      return guidance.next_actions;
    }
  }

  async getStrengthsAndWeaknesses(studentId: string) {
    try {
      const latest = await this.getLatestGuidance(studentId);
      const reasoning = latest.aiReasoning as any;
      return {
        strengths: reasoning.strengths || [],
        weaknesses: reasoning.weaknesses || [],
        learningStyle: reasoning.learning_style || "Adaptive",
        growthScore: reasoning.growth_score || 70,
      };
    } catch {
      // Generate if not available
      const guidance = await this.generateGuidance(studentId);
      return {
        strengths: (guidance as any).strengths || [],
        weaknesses: (guidance as any).weaknesses || [],
        learningStyle: (guidance as any).learning_style || "Adaptive",
        growthScore: (guidance as any).growth_score || 70,
      };
    }
  }

  async getSuggestedDomains(studentId: string) {
    try {
      const latest = await this.getLatestGuidance(studentId);
      const reasoning = latest.aiReasoning as any;
      return (reasoning?.recommended_domains || reasoning?.domains) || [];
    } catch {
      const guidance = await this.generateGuidance(studentId);
      return (guidance as any).recommended_domains || (guidance as any).domains || [];
    }
  }

  async explainInsight(insightKey: string, context: any) {
    try {
      const explanation = await aiClient.explainInsight(insightKey, context);
      return explanation;
    } catch (error) {
      logger.error(`Failed to explain insight ${insightKey}:`, error);
      throw error;
    }
  }

  async createReport(
    studentId: string,
    reportType: string = "Monthly",
    isPremium: boolean = false,
  ) {
    try {
      // Get latest guidance
      const guidance = await this.getLatestGuidance(studentId);
      const reasoning = guidance.aiReasoning;

      // Create report
      const report = await prisma.report.create({
        data: {
          studentId,
          reportType,
          isPremium,
          content: reasoning as any,
        },
      });

      logger.info(`Report created: ${report.id} for student ${studentId}`);
      return report;
    } catch (error) {
      logger.error(`Failed to create report for student ${studentId}:`, error);
      throw error;
    }
  }

  async getReports(studentId: string, limit: number = 10) {
    const reports = await prisma.report.findMany({
      where: { studentId },
      orderBy: { generatedDate: "desc" },
      take: limit,
    });

    return reports;
  }

  async shouldTriggerIntervention(
    studentId: string,
  ): Promise<{ shouldIntervene: boolean; reasons: string[] }> {
    try {
      const student = await prisma.student.findUnique({
        where: { id: studentId },
        include: {
          performanceRecords: { take: 10, orderBy: { examDate: "desc" } },
          behaviorRecords: { take: 5, orderBy: { incidentDate: "desc" } },
        },
      });

      if (!student) {
        throw new NotFoundError("Student not found");
      }

      const reasons: string[] = [];

      // Check for marks drop
      if (student.performanceRecords.length >= 2) {
        const recent = student.performanceRecords[0].percentage;
        const previous = student.performanceRecords[1].percentage;
        if (previous - recent > 20) {
          reasons.push(
            `Marks dropped ${(previous - recent).toFixed(1)}% from last exam`,
          );
        }
      }

      // Check for behavioral incidents
      const incidents = student.behaviorRecords.filter(
        (b) => b.severity === "Incident",
      );
      if (incidents.length > 2) {
        reasons.push(
          `${incidents.length} behavioral incidents in recent months`,
        );
      }

      // Check for consistent low performance
      const avgMarks =
        student.performanceRecords.length > 0
          ? student.performanceRecords.reduce(
              (sum, r) => sum + r.percentage,
              0,
            ) / student.performanceRecords.length
          : 0;

      if (avgMarks < 50) {
        reasons.push(
          `Average marks (${avgMarks.toFixed(0)}%) below expected threshold`,
        );
      }

      return {
        shouldIntervene: reasons.length > 0,
        reasons,
      };
    } catch (error) {
      logger.error(
        `Intervention check failed for student ${studentId}:`,
        error,
      );
      throw error;
    }
  }
}

export const guidanceService = new GuidanceService();
export default guidanceService;
