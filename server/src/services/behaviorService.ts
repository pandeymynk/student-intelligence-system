import prisma from "../../prisma";
import { NotFoundError } from "../middleware/errorHandler";
import logger from "../utils/logger";

export class BehaviorService {
  async record(
    studentId: string,
    tag: string,
    severity: "Positive" | "Normal" | "Warning" | "Incident" = "Normal",
    description?: string,
    incidentDate: Date = new Date(),
  ) {
    const record = await prisma.behaviorRecord.create({
      data: {
        studentId,
        tag,
        severity,
        description: description || `${severity} behavior: ${tag}`,
        incidentDate,
      },
    });

    logger.info(`Behavior record created: ${studentId} - ${tag} - ${severity}`);
    return record;
  }

  async getHistory(studentId: string, limit: number = 20, offset: number = 0) {
    const records = await prisma.behaviorRecord.findMany({
      where: { studentId },
      skip: offset,
      take: limit,
      orderBy: { incidentDate: "desc" },
    });

    const total = await prisma.behaviorRecord.count({ where: { studentId } });

    return { records, total, limit, offset };
  }

  async getByTag(studentId: string, tag: string) {
    const records = await prisma.behaviorRecord.findMany({
      where: { studentId, tag },
      orderBy: { incidentDate: "desc" },
    });

    return records;
  }

  async getBehaviorSummary(studentId: string) {
    const records = await prisma.behaviorRecord.findMany({
      where: { studentId },
      select: { tag: true, severity: true },
    });

    const summary = {
      totalRecords: records.length,
      byTag: {} as Record<
        string,
        { count: number; positive: number; warning: number; incident: number }
      >,
      bySeverity: {
        Positive: 0,
        Normal: 0,
        Warning: 0,
        Incident: 0,
      },
      riskScore: 0,
    };

    records.forEach((record) => {
      // By severity
      summary.bySeverity[record.severity]++;

      // By tag
      if (!summary.byTag[record.tag]) {
        summary.byTag[record.tag] = {
          count: 0,
          positive: 0,
          warning: 0,
          incident: 0,
        };
      }

      summary.byTag[record.tag].count++;
      if (record.severity === "Positive") {
        summary.byTag[record.tag].positive++;
      } else if (record.severity === "Warning") {
        summary.byTag[record.tag].warning++;
      } else if (record.severity === "Incident") {
        summary.byTag[record.tag].incident++;
      }
    });

    // Calculate risk score (0-100)
    // Incident = 10 points, Warning = 3 points, Positive = -1 point
    summary.riskScore = Math.max(
      0,
      Math.min(
        100,
        summary.bySeverity.Incident * 10 +
          summary.bySeverity.Warning * 3 -
          summary.bySeverity.Positive,
      ),
    );

    return summary;
  }

  async getPositiveRecognitions(studentId: string) {
    const records = await prisma.behaviorRecord.findMany({
      where: { studentId, severity: "Positive" },
      orderBy: { incidentDate: "desc" },
      take: 10,
    });

    return records;
  }

  async getConcerns(studentId: string) {
    const records = await prisma.behaviorRecord.findMany({
      where: {
        studentId,
        severity: { in: ["Warning", "Incident"] },
      },
      orderBy: { incidentDate: "desc" },
      take: 10,
    });

    return records;
  }

  async getTrendByTag(studentId: string, tag: string, days: number = 30) {
    const sinceDate = new Date();
    sinceDate.setDate(sinceDate.getDate() - days);

    const records = await prisma.behaviorRecord.findMany({
      where: {
        studentId,
        tag,
        incidentDate: { gte: sinceDate },
      },
      orderBy: { incidentDate: "asc" },
      select: { severity: true, incidentDate: true },
    });

    const trend = {
      tag,
      period: `last ${days} days`,
      recordCount: records.length,
      severity: {
        Positive: 0,
        Normal: 0,
        Warning: 0,
        Incident: 0,
      },
      recentTrend: "stable" as "stable" | "improving" | "deteriorating",
      history: records,
    };

    records.forEach((r) => {
      trend.severity[r.severity]++;
    });

    // Determine trend direction (recent vs older half)
    if (records.length >= 2) {
      const mid = Math.floor(records.length / 2);
      const recentIncidents = records
        .slice(mid)
        .filter((r) => r.severity === "Incident").length;
      const olderIncidents = records
        .slice(0, mid)
        .filter((r) => r.severity === "Incident").length;

      if (recentIncidents > olderIncidents) {
        trend.recentTrend = "deteriorating" as const;
      } else if (recentIncidents < olderIncidents) {
        trend.recentTrend = "improving" as const;
      }
    }

    return trend;
  }
}

export const behaviorService = new BehaviorService();
export default behaviorService;
