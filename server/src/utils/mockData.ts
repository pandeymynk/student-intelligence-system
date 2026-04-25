// In-memory mock database — used when PostgreSQL is unavailable
// All routes fall back to this data so the app works in demo/dev without a DB

export const MOCK_SCHOOL = {
  id: "school_demo_1",
  name: "Bright Future Academy",
  city: "New Delhi",
  state: "Delhi",
  location: "Sector 12, Dwarka, New Delhi - 110078",
  adminId: "user_admin_1",
  established: 2008,
  board: "CBSE",
  totalStudents: 420,
  totalTeachers: 38,
};

export const MOCK_STUDENTS = [
  { id: "student_1", userId: "user_student_1", email: "rahul.sharma@student.com", firstName: "Rahul", lastName: "Sharma", grade: "10", section: "A", stream: "Science", rollNumber: "101", schoolId: "school_demo_1", avatar: null, createdAt: "2023-06-01T00:00:00Z" },
  { id: "student_2", userId: "user_student_2", email: "priya.patel@student.com", firstName: "Priya", lastName: "Patel", grade: "10", section: "B", stream: "Commerce", rollNumber: "102", schoolId: "school_demo_1", avatar: null, createdAt: "2023-06-01T00:00:00Z" },
  { id: "student_3", userId: "user_student_3", email: "arjun.singh@student.com", firstName: "Arjun", lastName: "Singh", grade: "9", section: "A", stream: "Science", rollNumber: "103", schoolId: "school_demo_1", avatar: null, createdAt: "2023-06-01T00:00:00Z" },
  { id: "student_4", userId: "user_student_4", email: "sneha.gupta@student.com", firstName: "Sneha", lastName: "Gupta", grade: "11", section: "A", stream: "Humanities", rollNumber: "104", schoolId: "school_demo_1", avatar: null, createdAt: "2023-06-01T00:00:00Z" },
  { id: "student_5", userId: "user_student_5", email: "vikram.mehta@student.com", firstName: "Vikram", lastName: "Mehta", grade: "10", section: "C", stream: "Science", rollNumber: "105", schoolId: "school_demo_1", avatar: null, createdAt: "2023-06-01T00:00:00Z", atRisk: true },
];

const SUBJECTS = ["Mathematics", "Science", "English", "Hindi", "Social Studies"];

const EXAMS = [
  { type: "Unit Test 1", date: "2024-07-15" },
  { type: "Mid Term", date: "2024-09-10" },
  { type: "Unit Test 2", date: "2024-10-20" },
  { type: "Final Exam", date: "2024-12-15" },
  { type: "Unit Test 1", date: "2025-01-18" },
  { type: "Mid Term", date: "2025-03-05" },
];

// Module-level constants — not rebuilt on every call
const BASE_MARKS: Record<string, number> = {
  student_1: 78, student_2: 65, student_3: 72, student_4: 60, student_5: 45,
};
const SUBJECT_BONUS: Record<string, number> = {
  Mathematics: 5, Science: 3, English: 2, Hindi: 0, "Social Studies": -2,
};
const SUBJECT_PERFORMANCE = {
  Mathematics: { avg: 74, count: 420 },
  Science: { avg: 71, count: 420 },
  English: { avg: 78, count: 420 },
  Hindi: { avg: 68, count: 420 },
  "Social Studies": { avg: 73, count: 420 },
};

function getMarksForStudent(studentId: string, subject: string, examIndex: number): number {
  const seed = (studentId.charCodeAt(studentId.length - 1) + subject.length + examIndex * 7) % 100;
  const raw = (BASE_MARKS[studentId] || 70) + (SUBJECT_BONUS[subject] || 0) + (seed % 15) - 5;
  return Math.min(98, Math.max(35, raw));
}

export function getMockPerformanceRecords(studentId: string, limit = 30) {
  const records: any[] = [];
  EXAMS.forEach((exam, examIdx) => {
    SUBJECTS.forEach((subject, subIdx) => {
      records.push({
        id: `perf_${studentId}_${examIdx}_${subIdx}`,
        studentId,
        schoolId: "school_demo_1",
        subject,
        marks: getMarksForStudent(studentId, subject, examIdx),
        totalMarks: 100,
        percentage: getMarksForStudent(studentId, subject, examIdx),
        examType: exam.type,
        examDate: exam.date,
        createdAt: exam.date,
      });
    });
  });
  return records
    .sort((a, b) => new Date(b.examDate).getTime() - new Date(a.examDate).getTime())
    .slice(0, limit);
}

export function getMockBehaviorRecords(studentId: string) {
  return [
    { id: `beh_${studentId}_1`, studentId, schoolId: "school_demo_1", tag: "Participation", severity: "Positive", description: "Active participation in class discussion on environmental science.", incidentDate: "2025-02-10", reportedBy: "Mrs. Anjali Verma" },
    { id: `beh_${studentId}_2`, studentId, schoolId: "school_demo_1", tag: "Leadership", severity: "Positive", description: "Led the team project presentation with excellent coordination.", incidentDate: "2025-01-25", reportedBy: "Mr. Rajan Khanna" },
    { id: `beh_${studentId}_3`, studentId, schoolId: "school_demo_1", tag: "Attendance", severity: "Concern", description: "Absent for 3 consecutive days without prior notice.", incidentDate: "2025-01-08", reportedBy: "Class Teacher" },
    { id: `beh_${studentId}_4`, studentId, schoolId: "school_demo_1", tag: "Helpfulness", severity: "Positive", description: "Helped peers understand complex trigonometry concepts.", incidentDate: "2024-12-18", reportedBy: "Mrs. Anjali Verma" },
    { id: `beh_${studentId}_5`, studentId, schoolId: "school_demo_1", tag: "Discipline", severity: "Minor", description: "Late submission of assignment without valid reason.", incidentDate: "2024-11-30", reportedBy: "Mr. Rajan Khanna" },
  ];
}

export function getMockSkillTests(studentId: string) {
  const skills = [
    { name: "Analytical Thinking", category: "Cognitive", score: 78, date: "2025-02-20" },
    { name: "Verbal Communication", category: "Language", score: 72, date: "2025-02-15" },
    { name: "Numerical Ability", category: "Cognitive", score: 85, date: "2025-01-30" },
    { name: "Creative Problem Solving", category: "Creative", score: 68, date: "2025-01-20" },
    { name: "Leadership & Teamwork", category: "Social", score: 80, date: "2025-01-10" },
    { name: "Spatial Reasoning", category: "Cognitive", score: 75, date: "2024-12-22" },
    { name: "Emotional Intelligence", category: "Social", score: 82, date: "2024-12-15" },
    { name: "Technical Aptitude", category: "Technical", score: 70, date: "2024-11-28" },
  ];
  return skills.map((s, i) => ({
    id: `skill_${studentId}_${i}`,
    studentId,
    schoolId: "school_demo_1",
    skillName: s.name,
    category: s.category,
    score: s.score,
    maxScore: 100,
    testDate: s.date,
    notes: null,
  }));
}

export function getMockGuidance(studentId: string) {
  return {
    id: `guidance_${studentId}_latest`,
    studentId,
    growthScore: 74,
    strengths: ["Mathematics", "Analytical Thinking", "Problem Solving"],
    weaknesses: ["Hindi Literature", "Creative Writing"],
    learningStyle: "Visual-Analytical",
    nextActions: [
      "Focus on Hindi essay writing — practice 30 min daily",
      "Take 2 mock tests in Mathematics to solidify concepts",
      "Explore competitive programming to enhance analytical skills",
      "Join the school debate club to improve communication skills",
    ],
    careerDomains: [
      { domain: "Engineering & Technology", match: 88, description: "Strong analytical and mathematical foundation makes engineering an excellent fit.", paths: ["Computer Science", "Electrical Engineering", "Data Science"] },
      { domain: "Commerce & Finance", match: 72, description: "Numerical ability and logical thinking are valuable in finance and business.", paths: ["CA", "MBA Finance", "Investment Banking"] },
      { domain: "Science Research", match: 68, description: "Curiosity and analytical skills align well with scientific exploration.", paths: ["ISRO", "Research Scientist", "Medical Research"] },
    ],
    insights: "Based on 6 months of performance data, this student shows consistent strength in quantitative subjects with a clear analytical learning style. Recommend exploring STEM career pathways while actively working on language skills.",
    createdAt: new Date().toISOString(),
    reportType: "Monthly Analysis",
  };
}

export function getMockStudentProfile(studentId: string) {
  const student = MOCK_STUDENTS.find((s) => s.id === studentId) || { ...MOCK_STUDENTS[0], id: studentId };
  const records = getMockPerformanceRecords(studentId, 10);

  const subjectAverages: Record<string, number[]> = {};
  records.forEach((r) => {
    if (!subjectAverages[r.subject]) subjectAverages[r.subject] = [];
    subjectAverages[r.subject].push(r.percentage);
  });

  const avgMarks = records.length > 0
    ? Math.round(records.reduce((sum, r) => sum + r.percentage, 0) / records.length)
    : 0;

  const subjectSummary = Object.entries(subjectAverages).map(([subject, marks]) => ({
    subject,
    average: Math.round(marks.reduce((a, b) => a + b, 0) / marks.length),
    latest: marks[0],
    trend: marks.length > 1 ? (marks[0] > marks[marks.length - 1] ? "up" : "down") : "stable",
  }));

  return {
    ...student,
    summary: { averageMarks: avgMarks, subjectCount: SUBJECTS.length, recentMarksCount: records.length, subjectSummary },
    performanceRecords: records,
    behaviorRecords: getMockBehaviorRecords(studentId).slice(0, 3),
    skillTests: getMockSkillTests(studentId).slice(0, 3),
  };
}

export function getMockAtRiskStudents(_schoolId: string) {
  return [
    { studentId: "student_5", firstName: "Vikram", lastName: "Mehta", email: "vikram.mehta@student.com", grade: "10", section: "C", riskLevel: "high", reason: "Marks dropped 22% from last exam", recentAverage: 42 },
    { studentId: "student_6", firstName: "Anjali", lastName: "Kumar", email: "anjali.kumar@student.com", grade: "9", section: "B", riskLevel: "medium", reason: "3 behavioral concerns this term", recentAverage: 55 },
    { studentId: "student_7", firstName: "Rohan", lastName: "Mishra", email: "rohan.mishra@student.com", grade: "11", section: "A", riskLevel: "high", reason: "Average marks (44%) below threshold", recentAverage: 44 },
    { studentId: "student_8", firstName: "Pooja", lastName: "Agarwal", email: "pooja.agarwal@student.com", grade: "10", section: "A", riskLevel: "medium", reason: "Marks dropped 14% from last exam", recentAverage: 58 },
  ];
}

export function getMockSchoolDashboard(schoolId: string) {
  const atRiskCount = getMockAtRiskStudents(schoolId).length;
  return {
    totalStudents: 420,
    atRiskCount,
    avgPerformance: 73,
    newEnrollments: 12,
    subjectPerformance: SUBJECT_PERFORMANCE,
    // Legacy field aliases kept for backward compat with existing frontend reads
    total_students: 420,
    at_risk_count: atRiskCount,
    class_performance: { subjectPerformance: SUBJECT_PERFORMANCE },
  };
}

export function getMockWeeklyReport(schoolId: string) {
  return {
    school: MOCK_SCHOOL.name,
    weekOf: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
    newMarksRecorded: 84,
    newIncidents: 3,
    atRiskCount: getMockAtRiskStudents(schoolId).length,
    newEnrollments: 2,
    classPerformance: {
      totalStudents: 420,
      byGrade: {
        "9": { count: 120, avgMarks: 71 },
        "10": { count: 150, avgMarks: 74 },
        "11": { count: 100, avgMarks: 69 },
        "12": { count: 50, avgMarks: 76 },
      },
      subjectPerformance: SUBJECT_PERFORMANCE,
    },
  };
}

export function getMockNotifications(userId: string) {
  return [
    { id: "notif_1", userId, title: "New Guidance Report Available", message: "Your monthly career guidance analysis has been generated. Check your insights.", type: "update", read: false, actionUrl: "/dashboard/student/guidance", createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString() },
    { id: "notif_2", userId, title: "Mathematics Test Recorded", message: "Your Unit Test 1 score of 82/100 in Mathematics has been recorded.", type: "achievement", read: false, actionUrl: "/dashboard/student/performance", createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString() },
    { id: "notif_3", userId, title: "Weekly Progress Summary", message: "You've improved 8% in English this week. Keep it up!", type: "update", read: true, actionUrl: "/dashboard/student/progress", createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() },
    { id: "notif_4", userId, title: "Counselor Session Reminder", message: "Your career counseling session is scheduled for tomorrow at 2:00 PM.", type: "reminder", read: true, actionUrl: "/dashboard/student/guidance", createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() },
    { id: "notif_5", userId, title: "Science Score Alert", message: "Your recent Science test score (58%) is below your average. Consider reviewing the topics.", type: "alert", read: true, actionUrl: "/dashboard/student/performance", createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString() },
  ];
}

export const SUBSCRIPTION_TIERS = [
  {
    id: "basic", name: "Basic", price: 499, currency: "INR", interval: "month",
    features: ["Student progress tracking", "Monthly performance reports", "Basic guidance (3/month)", "Parent dashboard access"],
    priceId: "price_basic_monthly",
  },
  {
    id: "premium", name: "Premium", price: 999, currency: "INR", interval: "month", popular: true,
    features: ["Everything in Basic", "Unlimited AI guidance", "Detailed career analysis", "Counselor session booking", "Behavioral insights", "Priority support"],
    priceId: "price_premium_monthly",
  },
  {
    id: "enterprise", name: "School Plan", price: 4999, currency: "INR", interval: "month",
    features: ["Everything in Premium", "Unlimited students", "Bulk marks upload", "School-level analytics", "At-risk student alerts", "Dedicated account manager", "Custom reporting"],
    priceId: "price_enterprise_monthly",
  },
];
