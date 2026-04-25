// src/pages/parent/CounselorBooking.tsx

import React, { useState } from "react";
import { Layout, Card, Badge, Alert } from "@/components";
import ParentSidebar from "./ParentSidebar";
import {
  Calendar,
  Clock,
  User,
  MapPin,
  Phone,
  CheckCircle,
} from "lucide-react";

interface CounselorSession {
  id: string;
  counselor: string;
  specialization: string;
  bio: string;
  hourlyRate: number;
  availability: {
    day: string;
    date: string;
    slots: string[];
  }[];
  rating: number;
  image: string;
}

interface BookedSession {
  id: string;
  counselor: string;
  date: string;
  time: string;
  child: string;
  status: "confirmed" | "completed" | "cancelled";
}

const CounselorBooking: React.FC = () => {
  const [selectedCounselor, setSelectedCounselor] = useState<string | null>(
    null,
  );
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedChild, setSelectedChild] = useState<string>("1");
  const [bookingNotes, setBookingNotes] = useState<string>("");
  const [successMessage, setSuccessMessage] = useState("");
  const [bookedSessions, setBookedSessions] = useState<BookedSession[]>([
    {
      id: "1",
      counselor: "Dr. Anjali Patel",
      date: "2024-03-25",
      time: "3:00 PM",
      child: "Rahul Kumar",
      status: "confirmed",
    },
  ]);

  const children = ["Rahul Kumar", "Priya Sharma"];

  const counselors: CounselorSession[] = [
    {
      id: "1",
      counselor: "Dr. Anjali Patel",
      specialization: "Academic Guidance & Career Counseling",
      bio: "15+ years experience in academic and career guidance. Specializes in science and engineering stream planning.",
      hourlyRate: 500,
      availability: [
        {
          day: "Monday",
          date: "2024-03-25",
          slots: ["2:00 PM", "3:00 PM", "4:00 PM"],
        },
        {
          day: "Wednesday",
          date: "2024-03-27",
          slots: ["2:00 PM", "3:00 PM", "4:30 PM", "5:00 PM"],
        },
        {
          day: "Friday",
          date: "2024-03-29",
          slots: ["2:00 PM", "3:00 PM", "4:00 PM"],
        },
      ],
      rating: 4.8,
      image: "👩‍⚕️",
    },
    {
      id: "2",
      counselor: "Mr. Rajesh Kumar",
      specialization: "Behavioral & Social Skills",
      bio: "12+ years in child psychology and behavioral counseling. Expert in handling stress and anxiety in students.",
      hourlyRate: 450,
      availability: [
        {
          day: "Tuesday",
          date: "2024-03-26",
          slots: ["3:00 PM", "4:00 PM", "5:00 PM"],
        },
        {
          day: "Thursday",
          date: "2024-03-28",
          slots: ["2:30 PM", "3:30 PM", "4:30 PM", "5:30 PM"],
        },
      ],
      rating: 4.7,
      image: "👨‍⚕️",
    },
    {
      id: "3",
      counselor: "Ms. Prerna Singh",
      specialization: "Life Skills & Personality Development",
      bio: "10+ years in holistic student development. Focuses on confidence building and personality enhancement.",
      hourlyRate: 400,
      availability: [
        {
          day: "Monday",
          date: "2024-03-25",
          slots: ["4:00 PM", "5:00 PM", "5:30 PM"],
        },
        {
          day: "Wednesday",
          date: "2024-03-27",
          slots: ["3:00 PM", "4:00 PM", "5:00 PM"],
        },
        {
          day: "Saturday",
          date: "2024-03-30",
          slots: ["10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM"],
        },
      ],
      rating: 4.9,
      image: "👩‍🏫",
    },
  ];

  const selectedCounselorData = selectedCounselor
    ? counselors.find((c) => c.id === selectedCounselor)
    : null;
  const selectedDateData = selectedCounselorData?.availability.find(
    (a) => a.date === selectedDate,
  );

  const handleBookSession = () => {
    if (!selectedCounselor || !selectedDate || !selectedTime) {
      return;
    }

    const counselorName = selectedCounselorData?.counselor || "";
    const newSession: BookedSession = {
      id: String(bookedSessions.length + 1),
      counselor: counselorName,
      date: selectedDate,
      time: selectedTime,
      child: children[parseInt(selectedChild)] || "",
      status: "confirmed",
    };

    setBookedSessions([...bookedSessions, newSession]);
    setSuccessMessage(
      `Session booked with ${counselorName} on ${selectedDate} at ${selectedTime}`,
    );

    // Reset form
    setTimeout(() => {
      setSelectedCounselor(null);
      setSelectedDate(null);
      setSelectedTime(null);
      setBookingNotes("");
      setSuccessMessage("");
    }, 3000);
  };

  return (
    <Layout sidebar={<ParentSidebar />} title="Counselor Booking">
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Schedule Counselor Session
        </h2>

        {successMessage && (
          <Alert
            type="success"
            title="Session Booked Successfully!"
            message={successMessage}
            onClose={() => setSuccessMessage("")}
          />
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Counselor Selection */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Available Counselors
            </h3>

            {counselors.map((counselor) => (
              <Card
                key={counselor.id}
                className={`cursor-pointer transition-all ${
                  selectedCounselor === counselor.id
                    ? "border-2 border-primary-600 bg-primary-50"
                    : "hover:shadow-md"
                }`}
                onClick={() => {
                  setSelectedCounselor(counselor.id);
                  setSelectedDate(null);
                  setSelectedTime(null);
                }}
              >
                <div className="flex gap-4">
                  {/* Avatar */}
                  <div className="text-5xl flex-shrink-0">
                    {counselor.image}
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900">
                          {counselor.counselor}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {counselor.specialization}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">
                          ₹{counselor.hourlyRate}/hr
                        </p>
                        <div className="flex items-center gap-1 mt-1">
                          <span className="text-yellow-500">★</span>
                          <span className="text-sm font-medium text-gray-700">
                            {counselor.rating}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-gray-700 mb-3">
                      {counselor.bio}
                    </p>

                    {selectedCounselor === counselor.id && (
                      <div className="pt-3 border-t border-gray-200">
                        <p className="text-xs font-semibold text-gray-700 mb-2 uppercase">
                          Select Date & Time
                        </p>
                        <div className="space-y-2 max-h-48 overflow-y-auto">
                          {counselor.availability.map((avail) => (
                            <div
                              key={avail.date}
                              className="p-3 bg-gray-100 rounded-lg"
                            >
                              <p className="text-sm font-medium text-gray-900 mb-2">
                                <Calendar size={14} className="inline mr-2" />
                                {avail.day},{" "}
                                {new Date(avail.date).toLocaleDateString()}
                              </p>
                              <div className="grid grid-cols-3 gap-2">
                                {avail.slots.map((slot) => (
                                  <button
                                    key={slot}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedDate(avail.date);
                                      setSelectedTime(slot);
                                    }}
                                    className={`px-2 py-1 text-xs rounded font-medium transition-all ${
                                      selectedDate === avail.date &&
                                      selectedTime === slot
                                        ? "bg-primary-600 text-white"
                                        : "bg-white border border-gray-300 text-gray-700 hover:border-primary-300"
                                    }`}
                                  >
                                    {slot}
                                  </button>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Booking Summary */}
          {selectedCounselor && (
            <div className="lg:col-span-1">
              <Card title="Booking Summary" className="sticky top-4">
                <div className="space-y-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-600 font-medium uppercase mb-1">
                      Counselor
                    </p>
                    <p className="font-semibold text-gray-900">
                      {selectedCounselorData?.counselor}
                    </p>
                  </div>

                  {selectedDate && (
                    <>
                      <div>
                        <p className="text-xs text-gray-600 font-medium uppercase mb-1">
                          Date & Time
                        </p>
                        <p className="font-semibold text-gray-900 flex items-center gap-2">
                          <Calendar size={16} />
                          {selectedDate} @ {selectedTime}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs text-gray-600 font-medium uppercase mb-1">
                          Child
                        </p>
                        <select
                          value={selectedChild}
                          onChange={(e) => setSelectedChild(e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                        >
                          {children.map((child, idx) => (
                            <option key={idx} value={String(idx)}>
                              {child}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <p className="text-xs text-gray-600 font-medium uppercase mb-1">
                          Notes (Optional)
                        </p>
                        <textarea
                          value={bookingNotes}
                          onChange={(e) => setBookingNotes(e.target.value)}
                          placeholder="Any specific concerns or topics to discuss..."
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-primary-500"
                          rows={3}
                        />
                      </div>

                      <div>
                        <p className="text-xs text-gray-600 font-medium uppercase mb-1">
                          Cost
                        </p>
                        <p className="text-2xl font-bold text-primary-600">
                          ₹{selectedCounselorData?.hourlyRate}
                        </p>
                        <p className="text-xs text-gray-500">
                          for 1 hour session
                        </p>
                      </div>

                      <button
                        onClick={handleBookSession}
                        className="w-full px-4 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 transition-colors"
                      >
                        Confirm Booking
                      </button>
                    </>
                  )}
                </div>
              </Card>
            </div>
          )}
        </div>

        {/* Booked Sessions */}
        <Card
          title="📅 Your Booked Sessions"
          subtitle="Upcoming and past sessions"
        >
          <div className="space-y-3">
            {bookedSessions.length === 0 ? (
              <p className="text-center text-gray-600">
                No booked sessions yet
              </p>
            ) : (
              bookedSessions.map((session) => (
                <div
                  key={session.id}
                  className="p-4 border border-gray-200 rounded-lg"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        {session.counselor}
                      </h4>
                      <p className="text-sm text-gray-600">{session.child}</p>
                    </div>
                    <Badge
                      variant={
                        session.status === "confirmed" ? "success" : "info"
                      }
                      label={session.status}
                    />
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="flex items-center gap-1">
                      <Calendar size={16} />
                      {session.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={16} />
                      {session.time}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default CounselorBooking;
