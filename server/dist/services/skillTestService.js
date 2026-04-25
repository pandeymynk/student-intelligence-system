"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkillTestService = void 0;
const prisma_1 = __importDefault(require("../../prisma"));
const types_1 = require("../types");
const logger_1 = __importDefault(require("../utils/logger"));
class SkillTestService {
    async record(studentId, skillName, category = "General", score, testDate = new Date()) {
        // Validate score
        if (score < 0 || score > 100) {
            throw new Error("Score must be between 0 and 100");
        }
        const test = await prisma_1.default.skillTest.create({
            data: {
                studentId,
                skillName,
                category,
                score,
                testDate,
            },
        });
        logger_1.default.info(`Skill test recorded: ${studentId} - ${skillName} - ${score}/100`);
        return test;
    }
    async getHistory(studentId, limit = 20, offset = 0) {
        const tests = await prisma_1.default.skillTest.findMany({
            where: { studentId },
            skip: offset,
            take: limit,
            orderBy: { testDate: "desc" },
        });
        const total = await prisma_1.default.skillTest.count({ where: { studentId } });
        return { tests, total, limit, offset };
    }
    async getBySkill(studentId, skillName) {
        const tests = await prisma_1.default.skillTest.findMany({
            where: { studentId, skillName },
            orderBy: { testDate: "desc" },
        });
        if (tests.length === 0) {
            throw new types_1.NotFoundError(`No tests found for skill ${skillName}`);
        }
        return tests;
    }
    async getByCategory(studentId, category) {
        const tests = await prisma_1.default.skillTest.findMany({
            where: { studentId, category },
            orderBy: { testDate: "desc" },
        });
        return tests;
    }
    async getSkillProfile(studentId) {
        const tests = await prisma_1.default.skillTest.findMany({
            where: { studentId },
            orderBy: { testDate: "desc" },
        });
        const profile = {
            totalSkillsAssessed: new Set(tests.map((t) => t.skillName)).size,
            categories: new Set(tests.map((t) => t.category)),
            bySkill: {},
            byCategory: {},
            strengthSkills: [],
            developmentSkills: [],
        };
        // Group by skill
        tests.forEach((test) => {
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
                }
                else if (skillTests[skillTests.length - 1].score >
                    skillTests[0].score + 5) {
                    s.trend = "improving";
                }
            }
            // Categorize
            if (s.average >= 75) {
                profile.strengthSkills.push({ skillName: skill, score: s.latest });
            }
            else if (s.average < 60) {
                profile.developmentSkills.push({ skillName: skill, score: s.latest });
            }
        });
        Object.keys(profile.byCategory).forEach((cat) => {
            profile.byCategory[cat].average = parseFloat((profile.byCategory[cat].average / profile.byCategory[cat].tests).toFixed(2));
        });
        profile.categories = Array.from(profile.categories);
        return profile;
    }
    async getMonthlyProgress(studentId) {
        const lastMonth = new Date();
        lastMonth.setMonth(lastMonth.getMonth() - 1);
        const tests = await prisma_1.default.skillTest.findMany({
            where: {
                studentId,
                testDate: { gte: lastMonth },
            },
            orderBy: { testDate: "desc" },
        });
        const progress = {
            period: "Last 30 days",
            totalTests: tests.length,
            averageScore: tests.length > 0
                ? (tests.reduce((sum, t) => sum + t.score, 0) / tests.length).toFixed(2)
                : 0,
            skillsImproved: new Set(),
            skillsDeclined: new Set(),
            bySkill: {},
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
                const improvement = skillTests[0].score - skillTests[skillTests.length - 1].score;
                progress.bySkill[skill].improvement = parseFloat(improvement.toFixed(2));
                if (improvement > 5) {
                    progress.bySkill[skill].trend = "improving";
                    progress.skillsImproved.add(skill);
                }
                else if (improvement < -5) {
                    progress.bySkill[skill].trend = "declining";
                    progress.skillsDeclined.add(skill);
                }
            }
        });
        return progress;
    }
}
exports.SkillTestService = SkillTestService;
exports.default = new SkillTestService();
//# sourceMappingURL=skillTestService.js.map