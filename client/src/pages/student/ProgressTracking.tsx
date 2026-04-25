// src/pages/student/ProgressTracking.tsx

import React, { useState, useEffect } from "react";
import { Layout, Card, LoadingSpinner, Alert, Badge } from "@/components";
import { useAuth } from "@/hooks/useAuth";
import StudentSidebar from "./StudentSidebar";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp, Award, Zap, Target } from "lucide-react";

interface MilestoneData {
  date: string;
  title: string;
  description: string;
  type: "achievement" | "improvement" | "milestone";
}

const ProgressTracking: React.FC = () => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  // Mock data
  const progressData = [
    { month: "Jan", score: 62, motivation: 65, consistency: 60 },
    { month: "Feb", score: 68, motivation: 70, consistency: 68 },
    { month: "Mar", score: 75, motivation: 78, consistency: 75 },
  ];

  const milestones: MilestoneData[] = [
    {
      date: "Mar 20, 2024",
      title: "Math Score Reached 80%",
      description: "Congratulations on achieving excellence in Mathematics!",
      type: "achievement",
    },
    {
      date: "Mar 15, 2024",
      title: "7-Day Study Streak",
      description: "Consistent effort for 7 days straight. Keep it up!",
      type: "milestone",
    },
    {
      date: "Mar 10, 2024",
      title: "Improved Communication Skills",
      description: "Your communication score improved by 5 points this week",
      type: "improvement",
    },
    {
      date: "Mar 5, 2024",
      title: "Reached 70% Overall Average",
      description: "Your overall academic performance crossed the 70% mark",
      type: "achievement",
    },
  ];

  const badges = [
    {
      name: "Math Master",
      icon: "🔢",
      description: "Scored 80%+ in Mathematics",
    },
    {
      name: "Consistent Learner",
      icon: "📚",
      description: "7-day study streak",
    },
    { name: "Rising Star", icon: "⭐", description: "Improved by 10+ points" },
    {
      name: "Team Player",
      icon: "👥",
      description: "Excellent in group projects",
    },
  ];

  return (
    <Layout sidebar={<StudentSidebar />} title="Progress Tracking">
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Your Progress Journey
        </h2>

        {/* Overall Progress Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-primary-50 to-primary-100">
            <p className="text-sm text-gray-600 font-medium">Current Score</p>
            <p className="text-4xl font-bold text-primary-600 mt-2">75%</p>
            <p className="text-xs text-primary-500 mt-1">+13 pts from Jan</p>
          </Card>

          <Card className="bg-gradient-to-br from-success-50 to-success-100">
            <p className="text-sm text-gray-600 font-medium">Consistency</p>
            <p className="text-4xl font-bold text-success-600 mt-2">85%</p>
            <p className="text-xs text-success-500 mt-1">Study attendance</p>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100">
            <p className="text-sm text-gray-600 font-medium">Badges Earned</p>
            <p className="text-4xl font-bold text-orange-600 mt-2">4</p>
            <p className="text-xs text-orange-500 mt-1">Achievements</p>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100">
            <p className="text-sm text-gray-600 font-medium">Rank</p>
            <p className="text-4xl font-bold text-blue-600 mt-2">#12</p>
            <p className="text-xs text-blue-500 mt-1">In your school</p>
          </Card>
        </div>

        {/* Progress Trend */}
        <Card
          title="Progress Over Time"
          subtitle="Your academic performance trend"
        >
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={progressData}
                margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis domain={[0, 100]} />
                <Tooltip formatter={(value) => `${value}%`} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#3b82f6"
                  strokeWidth={2}
                  name="Academic Score"
                />
                <Line
                  type="monotone"
                  dataKey="motivation"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  name="Motivation Level"
                />
                <Line
                  type="monotone"
                  dataKey="consistency"
                  stroke="#10b981"
                  strokeWidth={2}
                  name="Study Consistency"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Badges */}
        <Card title="🏆 Your Badges" subtitle="Achievements you've unlocked">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {badges.map((badge, idx) => (
              <div
                key={idx}
                className="p-4 border border-primary-200 rounded-lg bg-primary-50 text-center hover:shadow-md transition-shadow"
              >
                <div className="text-4xl mb-2">{badge.icon}</div>
                <h4 className="font-semibold text-gray-900 mb-1">
                  {badge.name}
                </h4>
                <p className="text-xs text-gray-600">{badge.description}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Milestones */}
        <Card title="📅 Recent Milestones" subtitle="Your journey highlights">
          <div className="space-y-4">
            {milestones.map((milestone, idx) => (
              <div
                key={idx}
                className="flex gap-4 p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
              >
                {/* Icon */}
                <div className="flex-shrink-0">
                  {milestone.type === "achievement" && (
                    <div className="w-12 h-12 bg-success-100 rounded-full flex items-center justify-center">
                      <Award className="text-success-600" size={24} />
                    </div>
                  )}
                  {milestone.type === "milestone" && (
                    <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                      <Target className="text-primary-600" size={24} />
                    </div>
                  )}
                  {milestone.type === "improvement" && (
                    <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center">
                      <TrendingUp className="text-orange-600" size={24} />
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <h4 className="font-semibold text-gray-900">
                      {milestone.title}
                    </h4>
                    <Badge
                      variant={
                        milestone.type === "achievement"
                          ? "success"
                          : milestone.type === "milestone"
                            ? "info"
                            : "warning"
                      }
                      label={
                        milestone.type.charAt(0).toUpperCase() +
                        milestone.type.slice(1)
                      }
                      size="sm"
                    />
                  </div>
                  <p className="text-sm text-gray-600 mb-2">
                    {milestone.description}
                  </p>
                  <p className="text-xs text-gray-500">{milestone.date}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Goals */}
        <Card title="🎯 Your Goals" subtitle="What you're working towards">
          <div className="space-y-4">
            {[
              {
                goal: "Achieve 80% overall average",
                progress: 75,
                deadline: "Apr 30, 2024",
              },
              {
                goal: "Master Calculus concepts",
                progress: 60,
                deadline: "May 15, 2024",
              },
              {
                goal: "Improve writing skills",
                progress: 70,
                deadline: "Apr 15, 2024",
              },
              {
                goal: "Complete 50 skill tests",
                progress: 40,
                deadline: "Jun 30, 2024",
              },
            ].map((item, idx) => (
              <div key={idx} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-gray-900">{item.goal}</h4>
                  <span className="text-sm font-bold text-primary-600">
                    {item.progress}%
                  </span>
                </div>
                <div className="bg-gray-200 rounded-full h-2 overflow-hidden mb-2">
                  <div
                    className="bg-primary-600 h-full transition-all"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
                <p className="text-xs text-gray-600">Target: {item.deadline}</p>
              </div>
            ))}
          </div>
        </Card>

        {/* Recommendations */}
        <Card title="💡 Recommendations" subtitle="How to maintain momentum">
          <ul className="space-y-3">
            <li className="flex gap-3 p-3 bg-primary-50 rounded-lg">
              <span className="text-primary-600 font-bold">1.</span>
              <div>
                <p className="font-semibold text-primary-900">
                  Keep your study streak going
                </p>
                <p className="text-sm text-primary-700">
                  You're at 15 days! Just 5 more to earn the "Dedicated Scholar"
                  badge.
                </p>
              </div>
            </li>
            <li className="flex gap-3 p-3 bg-success-50 rounded-lg">
              <span className="text-success-600 font-bold">2.</span>
              <div>
                <p className="font-semibold text-success-900">
                  Focus on Chemistry next
                </p>
                <p className="text-sm text-success-700">
                  Your Chemistry average is at 65%. One more boost to reach 75%!
                </p>
              </div>
            </li>
            <li className="flex gap-3 p-3 bg-warning-50 rounded-lg">
              <span className="text-warning-600 font-bold">3.</span>
              <div>
                <p className="font-semibold text-warning-900">
                  Increase your peer learning
                </p>
                <p className="text-sm text-warning-700">
                  Group study sessions have been shown to improve retention by
                  40%.
                </p>
              </div>
            </li>
          </ul>
        </Card>
      </div>
    </Layout>
  );
};

export default ProgressTracking;
