// src/pages/student/ResourcesPage.tsx

import React, { useState } from "react";
import { Layout, Card, Badge } from "@/components";
import StudentSidebar from "./StudentSidebar";
import {
  BookOpen,
  Video,
  Lightbulb,
  Link as LinkIcon,
  Download,
  ChevronDown,
} from "lucide-react";

interface Resource {
  id: string;
  title: string;
  description: string;
  category:
    | "study-guide"
    | "video-tutorial"
    | "practice-test"
    | "external-link";
  subject: string;
  difficulty: "Easy" | "Medium" | "Hard";
  icon: React.ReactNode;
}

interface StudyTip {
  id: string;
  title: string;
  content: string;
  duration: string;
  icon: React.ReactNode;
}

const ResourcesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedSubject, setSelectedSubject] = useState<string>("all");

  const resources: Resource[] = [
    {
      id: "1",
      title: "Calculus Integration Masterclass",
      description:
        "Complete guide to understanding integration techniques, rules, and applications",
      category: "study-guide",
      subject: "Mathematics",
      difficulty: "Hard",
      icon: <BookOpen className="text-primary-600" size={20} />,
    },
    {
      id: "2",
      title: "Organic Chemistry Reactions Series",
      description:
        "Video tutorials covering 20+ essential organic chemistry reactions with mechanisms",
      category: "video-tutorial",
      subject: "Chemistry",
      difficulty: "Hard",
      icon: <Video className="text-orange-600" size={20} />,
    },
    {
      id: "3",
      title: "Physics Numericals Practice Set",
      description:
        "Curated problem set for kinematics, dynamics, and energy conservation",
      category: "practice-test",
      subject: "Physics",
      difficulty: "Medium",
      icon: <Lightbulb className="text-yellow-600" size={20} />,
    },
    {
      id: "4",
      title: "English Reading Comprehension",
      description:
        "Practice passages with detailed answer explanations and reading strategies",
      category: "practice-test",
      subject: "English",
      difficulty: "Medium",
      icon: <Lightbulb className="text-yellow-600" size={20} />,
    },
    {
      id: "5",
      title: "Khan Academy - Linear Algebra",
      description:
        "External resource: Free comprehensive video course on linear algebra basics",
      category: "external-link",
      subject: "Mathematics",
      difficulty: "Medium",
      icon: <LinkIcon className="text-blue-600" size={20} />,
    },
    {
      id: "6",
      title: "Biology Chapter Summaries",
      description:
        "Concise notes for each chapter with key concepts and diagrams",
      category: "study-guide",
      subject: "Biology",
      difficulty: "Easy",
      icon: <BookOpen className="text-green-600" size={20} />,
    },
    {
      id: "7",
      title: "History Timeline & Facts",
      description:
        "Interactive timeline of historical events with context and significance",
      category: "study-guide",
      subject: "History",
      difficulty: "Easy",
      icon: <BookOpen className="text-purple-600" size={20} />,
    },
    {
      id: "8",
      title: "Economics Concepts Explained",
      description:
        "Video explanations of microeconomics and macroeconomics principles with real examples",
      category: "video-tutorial",
      subject: "Economics",
      difficulty: "Medium",
      icon: <Video className="text-red-600" size={20} />,
    },
  ];

  const studyTips: StudyTip[] = [
    {
      id: "1",
      title: "The Pomodoro Technique",
      content:
        "Study for 25 minutes with full focus, then take a 5-minute break. Repeat 4 times, then take a longer 15-30 minute break. This technique optimizes focus and retention.",
      duration: "5 min read",
      icon: <Lightbulb className="text-primary-600" size={24} />,
    },
    {
      id: "2",
      title: "Active Recall for Better Retention",
      content:
        "Instead of re-reading notes, test yourself on the material. Close the book and try to recall what you learned. This creates stronger neural pathways.",
      duration: "4 min read",
      icon: <Lightbulb className="text-success-600" size={24} />,
    },
    {
      id: "3",
      title: "Spaced Repetition System",
      content:
        "Review material at increasing intervals (1 day, 3 days, 1 week, 2 weeks, 1 month). This optimizes long-term retention and reduces forgetting.",
      duration: "6 min read",
      icon: <Lightbulb className="text-orange-600" size={24} />,
    },
    {
      id: "4",
      title: "Mind Mapping for Complex Topics",
      content:
        "Create visual representations of concepts by connecting related ideas in a non-linear way. Helps with understanding relationships between topics.",
      duration: "5 min read",
      icon: <Lightbulb className="text-blue-600" size={24} />,
    },
    {
      id: "5",
      title: "Practice Problems Before Tests",
      content:
        'Solve similar problems to your exam questions. Focus on understanding the "why" behind each solution, not just memorizing steps.',
      duration: "4 min read",
      icon: <Lightbulb className="text-warning-600" size={24} />,
    },
    {
      id: "6",
      title: "Teach-Back Method",
      content:
        "Explain concepts to someone else as if they know nothing. If you can explain it simply, you truly understand it.",
      duration: "3 min read",
      icon: <Lightbulb className="text-success-600" size={24} />,
    },
  ];

  const faqs = [
    {
      q: "How should I use these resources?",
      a: "Start with study guides to understand concepts, watch videos for visual learning, then practice with problems. Customize based on your learning style.",
    },
    {
      q: "Can I download materials for offline use?",
      a: "Yes! Most PDFs and study guides have download buttons. Note that video tutorials require internet streaming.",
    },
    {
      q: "How often should I review these?",
      a: "Use spaced repetition: review immediately, then after 1 day, 3 days, 1 week, and 1 month for optimal retention.",
    },
    {
      q: "Are these resources aligned with my curriculum?",
      a: "Yes, all resources are mapped to your school curriculum and exam requirements. They follow official syllabus standards.",
    },
  ];

  // Filter logic
  const subjects = ["all", ...new Set(resources.map((r) => r.subject))];
  const categories = [
    { value: "all", label: "All Resources" },
    { value: "study-guide", label: "Study Guides" },
    { value: "video-tutorial", label: "Videos" },
    { value: "practice-test", label: "Practice" },
    { value: "external-link", label: "External Links" },
  ];

  const filtered = resources.filter(
    (r) =>
      (selectedCategory === "all" || r.category === selectedCategory) &&
      (selectedSubject === "all" || r.subject === selectedSubject),
  );

  return (
    <Layout sidebar={<StudentSidebar />} title="Learning Resources">
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">Learning Resources</h2>

        {/* Filters */}
        <Card title="Filter Resources" className="bg-gray-50">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Category Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Category
              </label>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => setSelectedCategory(cat.value)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      selectedCategory === cat.value
                        ? "bg-primary-600 text-white"
                        : "bg-white border border-gray-300 text-gray-700 hover:border-primary-300"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Subject Filter */}
            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-semibold text-gray-700 mb-2"
              >
                Subject
              </label>
              <select
                id="subject"
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
              >
                <option value="all">All Subjects</option>
                {subjects
                  .filter((s) => s !== "all")
                  .map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
              </select>
            </div>
          </div>
        </Card>

        {/* Resources Grid */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {filtered.length} Resource{filtered.length !== 1 ? "s" : ""} Found
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filtered.map((resource) => (
              <Card
                key={resource.id}
                className="hover:shadow-lg transition-shadow"
              >
                <div className="flex gap-3 mb-3">
                  {resource.icon}
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">
                      {resource.title}
                    </h4>
                    <p className="text-xs text-gray-600">{resource.subject}</p>
                  </div>
                  <Badge
                    variant={
                      resource.difficulty === "Hard"
                        ? "danger"
                        : resource.difficulty === "Medium"
                          ? "warning"
                          : "success"
                    }
                    label={resource.difficulty}
                    size="sm"
                  />
                </div>
                <p className="text-sm text-gray-600 mb-4">
                  {resource.description}
                </p>
                <button className="w-full px-3 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors flex items-center justify-center gap-2">
                  {resource.category === "external-link" ? (
                    <>
                      <LinkIcon size={16} />
                      Open Resource
                    </>
                  ) : (
                    <>
                      <Download size={16} />
                      Access Now
                    </>
                  )}
                </button>
              </Card>
            ))}
          </div>
        </div>

        {/* Study Tips */}
        <Card
          title="📚 Study Tips & Techniques"
          subtitle="Evidence-based learning strategies"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {studyTips.map((tip) => (
              <div
                key={tip.id}
                className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
              >
                <div className="flex gap-3 mb-3">
                  {tip.icon}
                  <div>
                    <h4 className="font-semibold text-gray-900">{tip.title}</h4>
                    <p className="text-xs text-gray-500">{tip.duration}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-700 leading-relaxed">
                  {tip.content}
                </p>
              </div>
            ))}
          </div>
        </Card>

        {/* FAQ */}
        <Card title="❓ Frequently Asked Questions">
          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <details
                key={idx}
                className="group border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors"
              >
                <summary className="flex items-center justify-between cursor-pointer font-semibold text-gray-900">
                  {faq.q}
                  <ChevronDown
                    size={20}
                    className="text-gray-600 group-open:rotate-180 transition-transform"
                  />
                </summary>
                <p className="mt-3 text-sm text-gray-700 leading-relaxed">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </Card>

        {/* Help Card */}
        <Card className="bg-gradient-to-r from-primary-50 to-blue-50 border border-primary-200">
          <div className="flex gap-4 items-start">
            <Lightbulb className="text-primary-600 flex-shrink-0" size={32} />
            <div>
              <h4 className="font-semibold text-primary-900 mb-1">
                Need More Help?
              </h4>
              <p className="text-sm text-primary-700 mb-3">
                Connect with a counselor for personalized learning guidance or
                reach out to your teacher for specific topics.
              </p>
              <button className="px-4 py-2 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors">
                Book a Counseling Session
              </button>
            </div>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default ResourcesPage;
