import ProfileForm from "@/components/Profileform";
import React from "react";


export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-blue-950 mb-6 text-center">
          Update Profile
        </h1>
        <ProfileForm/>
      </div>
    </div>
  );
}
