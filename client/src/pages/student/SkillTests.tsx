// src/pages/student/SkillTests.tsx

import React, { useState, useEffect } from "react";
import { Layout, Card, LoadingSpinner, Alert, Badge } from "@/components";
import { apiClient } from "@/api/client";
import { useAuth } from "@/hooks/useAuth";
import StudentSidebar from "./StudentSidebar";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { Zap, TrendingUp, Award } from "lucide-react";

interface SkillData {
  skill: string;
  category: string;
  latest: number;
  average: number;
  tests: number;
  trend: "up" | "down" | "stable";
}

export const SkillTests: React.FC = () => {
  const { user } = useAuth();
  const studentId = user?.id || "";

  const [skills, setSkills] = useState<SkillData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  useEffect(() => {
    loadSkills();
  }, [studentId]);

  const loadSkills = async () => {
    try {
      if (!studentId) {
        setError("Student ID not found");
        return;
      }

      const response = await apiClient.getSkillProfile(studentId);
      // Mock skill data
      const mockSkills: SkillData[] = [
        {
          skill: "Problem Solving",
          category: "Cognitive",
          latest: 82,
          average: 78,
          tests: 5,
          trend: "up",
        },
        {
          skill: "Critical Thinking",
          category: "Cognitive",
          latest: 75,
          average: 72,
          tests: 4,
          trend: "up",
        },
        {
          skill: "Communication",
          category: "Soft Skills",
          latest: 88,
          average: 85,
          tests: 6,
          trend: "stable",
        },
        {
          skill: "Teamwork",
          category: "Soft Skills",
          latest: 80,
          average: 80,
          tests: 5,
          trend: "stable",
        },
        {
          skill: "Creativity",
          category: "Creative",
          latest: 90,
          average: 87,
          tests: 4,
          trend: "up",
        },
        {
          skill: "Time Management",
          category: "Life Skills",
          latest: 70,
          average: 72,
          tests: 3,
          trend: "down",
        },
      ];

      setSkills(mockSkills);
    } catch (err: any) {
      setError(err.message || "Failed to load skills");
    } finally {
      setIsLoading(false);
    }
  };

  const categories = Array.from(new Set(skills.map((s) => s.category)));
  const filteredSkills = selectedCategory
    ? skills.filter((s) => s.category === selectedCategory)
    : skills;

  const radarData = filteredSkills.map((skill) => ({
    skill: skill.skill.substring(0, 10),
    score: skill.latest,
    fullName: skill.skill,
  }));

  if (isLoading) {
    return (
      <Layout sidebar={<StudentSidebar />} title="Skill Tests">
        <div className="flex justify-center py-12">
          <LoadingSpinner size="lg" text="Loading your skills..." />
        </div>
      </Layout>
    );
  }

  return (
    <Layout sidebar={<StudentSidebar />} title="Skill Tests">
      {error && (
        <Alert type="error" message={error} onClose={() => setError("")} />
      )}

      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Your Skills Profile
        </h2>

        {/* Filter by Category */}
        <Card>
          <div className="flex items-center gap-4 flex-wrap">
            <button
              onClick={() => setSelectedCategory("")}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedCategory === ""
                  ? "bg-primary-600 text-white"
                  : "bg-gray-100 text-gray-900 hover:bg-gray-200"
              }`}
            >
              All Skills
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === category
                    ? "bg-primary-600 text-white"
                    : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </Card>

        {/* Radar Chart */}
        <Card title="Skill Profile" subtitle="Visual view of your strengths">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="skill" />
                <PolarRadiusAxis domain={[0, 100]} />
                <Radar
                  name="Your Score"
                  dataKey="score"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Skills List */}
        <Card title="Skills Breakdown" subtitle="Detailed view of each skill">
          <div className="space-y-4">
            {filteredSkills.map((skill) => {
              const isStrength = skill.latest >= 80;
              const isDeveloping = skill.latest >= 60 && skill.latest < 80;

              return (
                <div
                  key={skill.skill}
                  className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        {skill.skill}
                      </h4>
                      <p className="text-xs text-gray-600">{skill.category}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-primary-600">
                        {skill.latest}%
                      </p>
                      <Badge
                        variant={
                          isStrength
                            ? "success"
                            : isDeveloping
                              ? "warning"
                              : "danger"
                        }
                        label={
                          skill.trend === "up"
                            ? "↑ Improving"
                            : skill.trend === "down"
                              ? "↓ Declining"
                              : "→ Stable"
                        }
                        size="sm"
                      />
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-3">
                    <div className="flex justify-between text-xs text-gray-600 mb-1">
                      <span>Latest: {skill.latest}%</span>
                      <span>Average: {skill.average}%</span>
                    </div>
                    <div className="bg-gray-200 rounded-full h-2 overflow-hidden flex gap-0.5">
                      <div
                        className="bg-primary-600 h-full transition-all"
                        style={{
                          width: `${(skill.latest / 100) * 100}%`,
                        }}
                      />
                    </div>
                  </div>

                  {/* Metadata */}
                  <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                    <span className="text-xs text-gray-600">
                      {skill.tests} tests taken
                    </span>
                    <button className="text-primary-600 text-xs font-semibold hover:underline">
                      View Details
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-gradient-to-br from-success-50 to-success-100">
            <div className="flex items-start gap-3">
              <Award
                className="text-success-600 flex-shrink-0 mt-1"
                size={24}
              />
              <div>
                <p className="text-sm text-gray-600 font-medium">
                  Strength Areas
                </p>
                <p className="text-3xl font-bold text-success-600 mt-1">
                  {filteredSkills.filter((s) => s.latest >= 80).length}
                </p>
                <p className="text-xs text-success-700 mt-1">
                  Skills you excel at
                </p>
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-warning-50 to-warning-100">
            <div className="flex items-start gap-3">
              <Zap className="text-warning-600 flex-shrink-0 mt-1" size={24} />
              <div>
                <p className="text-sm text-gray-600 font-medium">
                  In Development
                </p>
                <p className="text-3xl font-bold text-warning-600 mt-1">
                  {
                    filteredSkills.filter(
                      (s) => s.latest >= 60 && s.latest < 80,
                    ).length
                  }
                </p>
                <p className="text-xs text-warning-700 mt-1">
                  Skills to improve
                </p>
              </div>
            </div>
          </Card>

          <Card className="bg-gradient-to-br from-primary-50 to-primary-100">
            <div className="flex items-start gap-3">
              <TrendingUp
                className="text-primary-600 flex-shrink-0 mt-1"
                size={24}
              />
              <div>
                <p className="text-sm text-gray-600 font-medium">Improving</p>
                <p className="text-3xl font-bold text-primary-600 mt-1">
                  {filteredSkills.filter((s) => s.trend === "up").length}
                </p>
                <p className="text-xs text-primary-700 mt-1">
                  Skills trending up
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Monthly Progress */}
        <Card title="Monthly Progress" subtitle="Skill development over time">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={filteredSkills.slice(0, 5).map((skill) => ({
                  skill: skill.skill.substring(0, 12),
                  latest: skill.latest,
                  average: skill.average,
                }))}
                margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="skill" />
                <YAxis domain={[0, 100]} />
                <Tooltip formatter={(value) => [`${value}%`, ""]} />
                <Bar dataKey="latest" fill="#3b82f6" name="Latest Score" />
                <Bar dataKey="average" fill="#60a5fa" name="Average" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Recommendations */}
        <Card title="📚 Recommendations" subtitle="How to improve your skills">
          <ul className="space-y-3">
            {skills
              .filter((s) => s.latest < 70)
              .slice(0, 3)
              .map((skill) => (
                <li
                  key={skill.skill}
                  className="flex items-start gap-3 p-3 bg-warning-50 rounded-lg"
                >
                  <span className="text-warning-600 font-bold">•</span>
                  <div>
                    <p className="font-semibold text-warning-900">
                      Focus on {skill.skill}
                    </p>
                    <p className="text-sm text-warning-700 mt-1">
                      Your {skill.skill} score is at {skill.latest}%. Try
                      targeted practice to improve.
                    </p>
                  </div>
                </li>
              ))}
          </ul>
        </Card>
      </div>
    </Layout>
  );
};

export default SkillTests;
