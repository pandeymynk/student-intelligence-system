// src/pages/student/GuidanceHub.tsx

import React, { useState, useEffect } from "react";
import { Layout, Card, LoadingSpinner, Alert, Badge } from "@/components";
import { apiClient } from "@/api/client";
import { useAuth } from "@/hooks/useAuth";
import StudentSidebar from "./StudentSidebar";
import {
  Lightbulb,
  Zap,
  Target,
  MessageSquare,
  Download,
  RefreshCw,
} from "lucide-react";

interface GuidanceData {
  strengths: string[];
  weaknesses: string[];
  learning_style: string;
  growth_score: number;
  reasoning: string;
  domains: string[];
  next_actions: string[];
}

export const GuidanceHub: React.FC = () => {
  const { user } = useAuth();
  const studentId = user?.id || "";

  const [guidance, setGuidance] = useState<GuidanceData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState("");
  const [chatMessages, setChatMessages] = useState<
    Array<{ role: string; message: string }>
  >([
    {
      role: "assistant",
      message:
        "Hi! I'm your AI guidance coach. Ask me anything about your learning path, career options, or how to improve in specific subjects.",
    },
  ]);
  const [chatInput, setChatInput] = useState("");

  useEffect(() => {
    loadGuidance();
  }, [studentId]);

  const loadGuidance = async () => {
    try {
      if (!studentId) {
        setError("Student ID not found");
        return;
      }

      const response = await apiClient.getLatestGuidance(studentId);
      if (response.data) {
        setGuidance(response.data);
      }
    } catch (err: any) {
      // Guidance not generated yet, that's okay
      console.log("No guidance yet");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGenerateGuidance = async () => {
    setIsGenerating(true);
    setError("");

    try {
      const response = await apiClient.generateGuidance(studentId);
      setGuidance(response.data);
    } catch (err: any) {
      setError(err.message || "Failed to generate guidance");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMessage = chatInput;
    setChatInput("");
    setChatMessages((prev) => [
      ...prev,
      { role: "user", message: userMessage },
    ]);

    try {
      // Call AI chat endpoint (would need to be added to API client)
      // For now, mock response
      const mockResponse =
        "That's a great question! Based on your performance, I'd recommend focusing on your weak areas while maintaining your strengths.";
      setChatMessages((prev) => [
        ...prev,
        { role: "assistant", message: mockResponse },
      ]);
    } catch (err) {
      setError("Failed to send message");
    }
  };

  if (isLoading) {
    return (
      <Layout sidebar={<StudentSidebar />} title="Guidance Hub">
        <div className="flex justify-center py-12">
          <LoadingSpinner size="lg" text="Loading guidance..." />
        </div>
      </Layout>
    );
  }

  return (
    <Layout sidebar={<StudentSidebar />} title="Guidance Hub">
      {error && (
        <Alert type="error" message={error} onClose={() => setError("")} />
      )}

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            AI Guidance & Career Path
          </h2>
          <button
            onClick={handleGenerateGuidance}
            disabled={isGenerating}
            className="btn-primary flex items-center gap-2"
          >
            {isGenerating && <LoadingSpinner size="sm" />}
            {isGenerating ? "Generating..." : "Generate New Guidance"}
          </button>
        </div>

        {!guidance ? (
          <Card className="text-center py-12 border-2 border-dashed border-gray-300">
            <Lightbulb className="mx-auto text-gray-400 mb-4" size={48} />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No Guidance Yet
            </h3>
            <p className="text-gray-600 mb-6">
              Get personalized AI insights based on your academic performance,
              strengths, and weaknesses.
            </p>
            <button
              onClick={handleGenerateGuidance}
              disabled={isGenerating}
              className="btn-primary"
            >
              {isGenerating ? "Generating..." : "Generate Guidance"}
            </button>
          </Card>
        ) : (
          <>
            {/* Growth Score */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-br from-primary-50 to-primary-100">
                <p className="text-sm text-gray-600 font-medium">
                  Growth Score
                </p>
                <p className="text-4xl font-bold text-primary-600 mt-2">
                  {guidance.growth_score}
                </p>
                <div className="mt-3 bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-primary-600 h-full transition-all"
                    style={{ width: `${guidance.growth_score}%` }}
                  />
                </div>
                <p className="text-xs text-primary-500 mt-2">
                  Overall academic growth
                </p>
              </Card>

              <Card className="bg-gradient-to-br from-orange-50 to-orange-100">
                <p className="text-sm text-gray-600 font-medium">
                  Learning Style
                </p>
                <p className="text-2xl font-bold text-orange-600 mt-2">
                  {guidance.learning_style}
                </p>
                <p className="text-xs text-orange-500 mt-3">
                  Customize your study approach
                </p>
              </Card>

              <Card className="bg-gradient-to-br from-success-50 to-success-100">
                <p className="text-sm text-gray-600 font-medium">
                  Domains Match
                </p>
                <p className="text-2xl font-bold text-success-600 mt-2">
                  {guidance.domains.length}
                </p>
                <p className="text-xs text-success-500 mt-3">
                  Career paths suggested
                </p>
              </Card>
            </div>

            {/* Strengths & Weaknesses */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card title="💪 Your Strengths" subtitle="Areas where you excel">
                <div className="space-y-2">
                  {guidance.strengths.map((strength, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3 bg-success-50 rounded-lg"
                    >
                      <Zap
                        className="text-success-600 flex-shrink-0 mt-1"
                        size={18}
                      />
                      <div>
                        <p className="font-semibold text-success-900">
                          {strength}
                        </p>
                        <p className="text-xs text-success-700 mt-1">
                          Keep building on this!
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card
                title="🎯 Areas to Improve"
                subtitle="Topics that need focus"
              >
                <div className="space-y-2">
                  {guidance.weaknesses.map((weakness, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 p-3 bg-warning-50 rounded-lg"
                    >
                      <Target
                        className="text-warning-600 flex-shrink-0 mt-1"
                        size={18}
                      />
                      <div>
                        <p className="font-semibold text-warning-900">
                          {weakness}
                        </p>
                        <p className="text-xs text-warning-700 mt-1">
                          Consider extra practice here
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* Suggested Domains */}
            <Card
              title="🚀 Career Path Suggestions"
              subtitle="Domains that match your profile"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {guidance.domains.map((domain, idx) => (
                  <div
                    key={idx}
                    className="p-4 border border-primary-200 rounded-lg bg-primary-50 hover:shadow-md transition-shadow"
                  >
                    <h4 className="font-semibold text-gray-900 mb-2">
                      {domain}
                    </h4>
                    <p className="text-xs text-gray-600 mb-3">
                      Based on your strengths and learning style, you're
                      well-suited for this path.
                    </p>
                    <button className="text-primary-600 text-sm font-semibold hover:underline">
                      Learn More →
                    </button>
                  </div>
                ))}
              </div>
            </Card>

            {/* Next Actions */}
            <Card
              title="📋 Your Action Plan"
              subtitle="Recommended steps for the next month"
            >
              <ol className="space-y-4">
                {guidance.next_actions.map((action, idx) => (
                  <li key={idx} className="flex gap-4">
                    <div className="flex-shrink-0 flex items-center justify-center h-8 w-8 rounded-full bg-primary-600 text-white font-bold">
                      {idx + 1}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{action}</p>
                      <p className="text-sm text-gray-600 mt-1">
                        This will help you improve steadily
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Card>

            {/* Reasoning */}
            <Card
              title="💡 How We Generated This Guidance"
              subtitle="Transparency in AI recommendations"
            >
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-sm text-gray-700">{guidance.reasoning}</p>
              </div>
            </Card>
          </>
        )}

        {/* AI Chat */}
        <Card
          title="💬 Chat with Your AI Coach"
          subtitle="Ask questions about your learning"
        >
          <div className="space-y-4">
            {/* Chat Messages */}
            <div className="h-96 bg-gray-50 rounded-lg p-4 overflow-y-auto space-y-4 border border-gray-200">
              {chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-xs px-4 py-2 rounded-lg ${
                      msg.role === "user"
                        ? "bg-primary-600 text-white"
                        : "bg-gray-200 text-gray-900"
                    }`}
                  >
                    <p className="text-sm">{msg.message}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <form onSubmit={handleSendMessage} className="flex gap-3">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask me anything about your studies..."
                className="form-input flex-1"
              />
              <button
                type="submit"
                disabled={!chatInput.trim()}
                className="btn-primary flex items-center gap-2"
              >
                <MessageSquare size={18} />
                Send
              </button>
            </form>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default GuidanceHub;
