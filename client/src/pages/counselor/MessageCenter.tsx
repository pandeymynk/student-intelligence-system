// src/pages/counselor/MessageCenter.tsx

import React, { useState } from "react";
import { Layout, Card } from "@/components";
import CounselorSidebar from "./CounselorSidebar";
import { Send, Search, Clock } from "lucide-react";

interface Message {
  id: string;
  sender: "counselor" | "student";
  senderName: string;
  content: string;
  timestamp: string;
}

interface Conversation {
  id: string;
  studentName: string;
  studentGrade: string;
  lastMessage: string;
  lastMessageTime: string;
  unread: number;
  messages: Message[];
}

const MessageCenter: React.FC = () => {
  const [conversations, setConversations] = useState<Conversation[]>([
    {
      id: "1",
      studentName: "Rahul Kumar",
      studentGrade: "10A",
      lastMessage:
        "Thank you for the stress management tips. I will practice them daily.",
      lastMessageTime: "2024-03-20 3:45 PM",
      unread: 1,
      messages: [
        {
          id: "m1",
          sender: "counselor",
          senderName: "You",
          content:
            "Hi Rahul, how are you feeling today? Have you been practicing the stress management techniques?",
          timestamp: "2024-03-20 2:15 PM",
        },
        {
          id: "m2",
          sender: "student",
          senderName: "Rahul Kumar",
          content:
            "Hi ma'am, I've been practicing them. They help reduce my anxiety.",
          timestamp: "2024-03-20 3:30 PM",
        },
        {
          id: "m3",
          sender: "counselor",
          senderName: "You",
          content:
            "That's wonderful! Keep it up. Continue for at least 2 weeks and let me know if you see improvement.",
          timestamp: "2024-03-20 3:40 PM",
        },
        {
          id: "m4",
          sender: "student",
          senderName: "Rahul Kumar",
          content:
            "Thank you for the stress management tips. I will practice them daily.",
          timestamp: "2024-03-20 3:45 PM",
        },
      ],
    },
    {
      id: "2",
      studentName: "Priya Sharma",
      studentGrade: "10B",
      lastMessage: "Sure, I will send the documents by Friday. Thank you!",
      lastMessageTime: "2024-03-19 4:20 PM",
      unread: 0,
      messages: [
        {
          id: "m5",
          sender: "counselor",
          senderName: "You",
          content: "Hi Priya, how is your college search coming along?",
          timestamp: "2024-03-19 2:00 PM",
        },
        {
          id: "m6",
          sender: "student",
          senderName: "Priya Sharma",
          content:
            "It's going well. I've shortlisted some colleges. Can I send you the list?",
          timestamp: "2024-03-19 3:45 PM",
        },
        {
          id: "m7",
          sender: "counselor",
          senderName: "You",
          content: "Yes, please! I can review and provide feedback.",
          timestamp: "2024-03-19 4:00 PM",
        },
        {
          id: "m8",
          sender: "student",
          senderName: "Priya Sharma",
          content: "Sure, I will send the documents by Friday. Thank you!",
          timestamp: "2024-03-19 4:20 PM",
        },
      ],
    },
    {
      id: "3",
      studentName: "Arjun Singh",
      studentGrade: "9C",
      lastMessage: "I will improve my behavior. Thanks for the encouragement.",
      lastMessageTime: "2024-03-18 5:00 PM",
      unread: 0,
      messages: [
        {
          id: "m9",
          sender: "counselor",
          senderName: "You",
          content:
            "Arjun, I heard good feedback from your teachers about your behavior improvement.",
          timestamp: "2024-03-18 3:30 PM",
        },
        {
          id: "m10",
          sender: "student",
          senderName: "Arjun Singh",
          content: "Thank you ma'am. I am trying my best.",
          timestamp: "2024-03-18 4:45 PM",
        },
        {
          id: "m11",
          sender: "counselor",
          senderName: "You",
          content: "Keep up the great work! You're making excellent progress.",
          timestamp: "2024-03-18 4:50 PM",
        },
        {
          id: "m12",
          sender: "student",
          senderName: "Arjun Singh",
          content: "I will improve my behavior. Thanks for the encouragement.",
          timestamp: "2024-03-18 5:00 PM",
        },
      ],
    },
  ]);

  const [selectedConversation, setSelectedConversation] =
    useState<Conversation>(conversations[0]);
  const [messageInput, setMessageInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = conversations.filter((c) =>
    c.studentName.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleSendMessage = () => {
    if (!messageInput.trim() || !selectedConversation) return;

    const newMessage: Message = {
      id: `m${Date.now()}`,
      sender: "counselor",
      senderName: "You",
      content: messageInput,
      timestamp: new Date().toLocaleString(),
    };

    const updatedConversations = conversations.map((c) => {
      if (c.id === selectedConversation.id) {
        return {
          ...c,
          messages: [...c.messages, newMessage],
          lastMessage: messageInput,
          lastMessageTime: new Date().toLocaleString(),
        };
      }
      return c;
    });

    setConversations(updatedConversations);
    setSelectedConversation({
      ...selectedConversation,
      messages: [...selectedConversation.messages, newMessage],
    });
    setMessageInput("");
  };

  return (
    <Layout sidebar={<CounselorSidebar />} title="Messages">
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">Student Messages</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
          {/* Conversation List */}
          <div className="lg:col-span-1 space-y-3 overflow-y-auto">
            {/* Search */}
            <div className="sticky top-0 bg-white p-3 rounded-lg border border-gray-200">
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-3 top-3 text-gray-400"
                />
                <input
                  type="text"
                  placeholder="Search students..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500 text-sm"
                />
              </div>
            </div>

            {/* Conversations */}
            {filtered.map((conv) => (
              <div
                key={conv.id}
                onClick={() => setSelectedConversation(conv)}
                className={`p-4 rounded-lg cursor-pointer transition-all ${
                  selectedConversation.id === conv.id
                    ? "bg-primary-600 text-white border-2 border-primary-700"
                    : "bg-white border border-gray-200 hover:shadow-md"
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold">{conv.studentName}</h4>
                  {conv.unread > 0 && (
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-bold ${
                        selectedConversation.id === conv.id
                          ? "bg-white text-primary-600"
                          : "bg-primary-600 text-white"
                      }`}
                    >
                      {conv.unread}
                    </span>
                  )}
                </div>
                <p
                  className={`text-xs ${selectedConversation.id === conv.id ? "text-primary-100" : "text-gray-600"}`}
                >
                  {conv.studentGrade}
                </p>
                <p
                  className={`text-sm mt-2 line-clamp-2 ${
                    selectedConversation.id === conv.id
                      ? "text-primary-50"
                      : "text-gray-600"
                  }`}
                >
                  {conv.lastMessage}
                </p>
                <p
                  className={`text-xs mt-2 flex items-center gap-1 ${
                    selectedConversation.id === conv.id
                      ? "text-primary-100"
                      : "text-gray-500"
                  }`}
                >
                  <Clock size={12} />
                  {conv.lastMessageTime}
                </p>
              </div>
            ))}
          </div>

          {/* Chat Area */}
          {selectedConversation && (
            <Card className="lg:col-span-2 flex flex-col">
              {/* Header */}
              <div className="border-b border-gray-200 pb-4 mb-4">
                <h4 className="text-lg font-semibold text-gray-900">
                  {selectedConversation.studentName}
                </h4>
                <p className="text-sm text-gray-600">
                  {selectedConversation.studentGrade}
                </p>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                {selectedConversation.messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === "counselor" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-xs px-4 py-2 rounded-lg ${
                        message.sender === "counselor"
                          ? "bg-primary-600 text-white rounded-br-none"
                          : "bg-gray-200 text-gray-900 rounded-bl-none"
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                      <p
                        className={`text-xs mt-1 ${message.sender === "counselor" ? "text-primary-100" : "text-gray-600"}`}
                      >
                        {message.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Input Area */}
              <div className="border-t border-gray-200 pt-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    placeholder="Type your message..."
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary-500"
                  />
                  <button
                    onClick={handleSendMessage}
                    className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium flex items-center gap-2"
                  >
                    <Send size={18} />
                  </button>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default MessageCenter;
