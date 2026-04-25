import prisma from "../../prisma";
import { NotFoundError } from "../middleware/errorHandler";
import logger from "../utils/logger";

export class SkillTestService {
  async record(
    studentId: string,
    skillName: string,
    category: string = "General",
    score: number,
    testDate: Date = new Date(),
  ) {
    // Validate score
    if (score < 0 || score > 100) {
      throw new Error("Score must be between 0 and 100");
    }

    const test = await prisma.skillTest.create({
      data: {
        studentId,
        skillName,
        category,
        score,
        testDate,
      },
    });

    logger.info(
      `Skill test recorded: ${studentId} - ${skillName} - ${score}/100`,
    );
    return test;
  }

  async getHistory(studentId: string, limit: number = 20, offset: number = 0) {
    const tests = await prisma.skillTest.findMany({
      where: { studentId },
      skip: offset,
      take: limit,
      orderBy: { testDate: "desc" },
    });

    const total = await prisma.skillTest.count({ where: { studentId } });

    return { tests, total, limit, offset };
  }

  async getBySkill(studentId: string, skillName: string) {
    const tests = await prisma.skillTest.findMany({
      where: { studentId, skillName },
      orderBy: { testDate: "desc" },
    });

    if (tests.length === 0) {
      throw new NotFoundError(`No tests found for skill ${skillName}`);
    }

    return tests;
  }

  async getByCategory(studentId: string, category: string) {
    const tests = await prisma.skillTest.findMany({
      where: { studentId, category },
      orderBy: { testDate: "desc" },
    });

    return tests;
  }

  async getSkillProfile(studentId: string) {
    const tests = await prisma.skillTest.findMany({
      where: { studentId },
      orderBy: { testDate: "desc" },
    });

    const profile = {
      totalSkillsAssessed: tests.length > 0 ? new Set(tests.map((t) => t.skillName)).size : 0,
      categories: new Set<string>(),
      bySkill: {} as Record<
        string,
        { latest: number; average: number; tests: number; trend: string }
      >,
      byCategory: {} as Record<string, { average: number; tests: number }>,
      strengthSkills: [] as { skillName: string; score: number }[],
      developmentSkills: [] as { skillName: string; score: number }[],
    };

    // Group by skill
    tests.forEach((test) => {
      profile.categories.add(test.category);
      if (!profile.bySkill[test.skillName]) {
        profile.bySkill[test.skillName] = {
          latest: 0,
          average: 0,
          tests: 0,
          trend: "stable",
        };
      }

      const skill = profile.bySkill[test.skillName];
      if (skill.tests === 0) {
        skill.latest = test.score;
      }
      skill.average += test.score;
      skill.tests++;
    });

    // Group by category
    tests.forEach((test) => {
      if (!profile.byCategory[test.category]) {
        profile.byCategory[test.category] = { average: 0, tests: 0 };
      }
      profile.byCategory[test.category].average += test.score;
      profile.byCategory[test.category].tests++;
    });

    // Calculate averages and trends
    Object.keys(profile.bySkill).forEach((skill) => {
      const s = profile.bySkill[skill];
      s.average = parseFloat((s.average / s.tests).toFixed(2));

      // Determine trend
      const skillTests = tests.filter((t) => t.skillName === skill).reverse();
      if (skillTests.length >= 2) {
        if (skillTests[skillTests.length - 1].score < skillTests[0].score) {
          s.trend = "declining";
        } else if (
          skillTests[skillTests.length - 1].score >
          skillTests[0].score + 5
        ) {
          s.trend = "improving";
        }
      }

      // Categorize
      if (s.average >= 75) {
        profile.strengthSkills.push({ skillName: skill, score: s.latest });
      } else if (s.average < 60) {
        profile.developmentSkills.push({ skillName: skill, score: s.latest });
      }
    });

    Object.keys(profile.byCategory).forEach((cat) => {
      profile.byCategory[cat].average = parseFloat(
        (
          profile.byCategory[cat].average / profile.byCategory[cat].tests
        ).toFixed(2),
      );
    });

    const categoriesArray = Array.from(profile.categories);

    return {
      ...profile,
      categories: categoriesArray,
    };
  }

  async getMonthlyProgress(studentId: string) {
    const lastMonth = new Date();
    lastMonth.setMonth(lastMonth.getMonth() - 1);

    const tests = await prisma.skillTest.findMany({
      where: {
        studentId,
        testDate: { gte: lastMonth },
      },
      orderBy: { testDate: "desc" },
    });

    const progress = {
      period: "Last 30 days",
      totalTests: tests.length,
      averageScore:
        tests.length > 0
          ? (tests.reduce((sum, t) => sum + t.score, 0) / tests.length).toFixed(
              2,
            )
          : 0,
      skillsImproved: new Set<string>(),
      skillsDeclined: new Set<string>(),
      bySkill: {} as Record<
        string,
        { tests: number; trend: string; improvement: number }
      >,
    };

    // Group by skill
    tests.forEach((test) => {
      if (!progress.bySkill[test.skillName]) {
        progress.bySkill[test.skillName] = {
          tests: 0,
          trend: "stable",
          improvement: 0,
        };
      }
      progress.bySkill[test.skillName].tests++;
    });

    // Calculate trends per skill
    Object.keys(progress.bySkill).forEach((skill) => {
      const skillTests = tests.filter((t) => t.skillName === skill).reverse();
      if (skillTests.length >= 2) {
        const improvement =
          skillTests[0].score - skillTests[skillTests.length - 1].score;
        progress.bySkill[skill].improvement = parseFloat(
          improvement.toFixed(2),
        );

        if (improvement > 5) {
          progress.bySkill[skill].trend = "improving";
          progress.skillsImproved.add(skill);
        } else if (improvement < -5) {
          progress.bySkill[skill].trend = "declining";
          progress.skillsDeclined.add(skill);
        }
      }
    });

    return progress;
  }
}

export const skillTestService = new SkillTestService();
export default skillTestService;
