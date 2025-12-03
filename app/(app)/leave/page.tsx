'use client';

import { useUser } from "@clerk/nextjs";
import LeaveManagement from "../../../components/leave/LeaveManagement";

export default function LeavePage() {
  const { user } = useUser();

  return (
    <div className="leave-management min-h-screen bg-gray-50/30">
      <LeaveManagement 
        userId={user?.id} 
        onLeaveUpdate={() => console.log('Leave updated')}
      />
    </div>
  );
}