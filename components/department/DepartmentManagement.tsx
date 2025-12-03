'use client';

import { useState, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';
import { Department } from '../../types/Department';
import DepartmentHeader from './DepartmentHeader';
import DepartmentCard from './DepartmentCard';
import DepartmentStats from './DepartmentStats';
import AddDepartmentModal from './modals/AddDepartmentModal';
import AddMemberOffcanvas from './offcanvas/AddMemberOffcanvas';
import DepartmentSettingsOffcanvas from './offcanvas/DepartmentSettingsOffcanvas';

interface DepartmentStatsData {
  totalMembers: number;
  activeToday: number;
  onLeave: number;
  departments: number;
}

export default function DepartmentManagement() {
  const { user } = useUser();
  const [departments, setDepartments] = useState<Department[]>([]);
  const [teamStats, setDepartmentStats] = useState<DepartmentStatsData>({
    totalMembers: 0,
    activeToday: 0,
    onLeave: 0,
    departments: 0
  });
  const [loading, setLoading] = useState(true);
  const [showAddDepartment, setShowAddDepartment] = useState(false);
  const [showAddMember, setShowAddMember] = useState(false);
  const [showDepartmentSettings, setShowDepartmentSettings] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);

  // Fetch team data from API
  useEffect(() => {
    fetchDepartmentData();
  }, []);

  const fetchDepartmentData = async () => {
    try {
      setLoading(true);
      
      const [deptRes, statsRes] = await Promise.all([
        fetch('/api/team/departments'),
        fetch('/api/team/stats')
      ]);

      if (deptRes.ok) {
        const deptData = await deptRes.json();
        
        setDepartments(deptData.departments || []);
      }

      if (statsRes.ok) {
        const statsData = await statsRes.json();

        setDepartmentStats(statsData); 
      }
    } catch (error) {
      console.error('Failed to fetch team data:', error);
      // Fallback mock data
      setDepartments([
        {
          id: '1',
          name: 'Engineering',
          description: 'Software development team',
          headId: 'user-1',
          memberCount: 15,
          activeMembers: 12,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          id: '2',
          name: 'Marketing',
          description: 'Digital marketing and campaigns',
          headId: 'user-2',
          memberCount: 8,
          activeMembers: 7,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ]);
      
      setDepartmentStats({
        totalMembers: 47,
        activeToday: 42,
        onLeave: 5,
        departments: 6
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAddDepartment = async (teamData: any) => {
    try {
      const response = await fetch('/api/team/departments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(teamData)
      });

      if (response.ok) {
        setShowAddDepartment(false);
        fetchDepartmentData(); // Refresh data
      }
    } catch (error) {
      console.error('Failed to create team:', error);
    }
  };

  const handleAddMember = async (memberData: any) => {
    try {
      const response = await fetch('/api/team/members', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(memberData)
      });

      if (response.ok) {
        setShowAddMember(false);
        fetchDepartmentData(); // Refresh data
      }
    } catch (error) {
      console.error('Failed to add member:', error);
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-50">
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <div className="text-muted">Loading team data...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="team-management">
      {/* Header with Actions */}
      <DepartmentHeader
        stats={teamStats}
        onAddDepartment={() => setShowAddDepartment(true)}
        onAddMember={() => setShowAddMember(true)}
        onSettings={() => setShowDepartmentSettings(true)}
      />

      {/* Department Statistics */}
      <DepartmentStats stats={teamStats} />

      {/* Departments Grid */}
      <div className="row">
        {departments.map((department, index) => (
          <div key={department.id} className="col-xl-4 mb-4">
            <DepartmentCard
              department={department}
              onSettings={(dept) => {
                setSelectedDepartment(dept);
                setShowDepartmentSettings(true);
              }}
            />
          </div>
        ))}
        
        {/* Empty State */}
        {departments.length === 0 && (
          <div className="col-12">
            <div className="card border-dashed">
              <div className="card-body text-center py-5">
                <div className="text-muted mb-3">
                  <i className="bi bi-people fs-1"></i>
                </div>
                <h5 className="text-dark mb-2">No teams created yet</h5>
                <p className="text-muted mb-3">
                  Start by creating your first team to organize your members
                </p>
                <button 
                  className="btn btn-primary"
                  onClick={() => setShowAddDepartment(true)}
                >
                  <i className="bi bi-plus-circle me-2"></i>
                  Create First Department
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modals and Offcanvas */}
      <AddDepartmentModal
        show={showAddDepartment}
        onHide={() => setShowAddDepartment(false)}
        onSubmit={handleAddDepartment}
      />

      <AddMemberOffcanvas
        show={showAddMember}
        onHide={() => setShowAddMember(false)}
        onSubmit={handleAddMember}
        departments={departments}
      />

      <DepartmentSettingsOffcanvas
        show={showDepartmentSettings}
        onHide={() => {
          setShowDepartmentSettings(false);
          setSelectedDepartment(null);
        }}
        department={selectedDepartment}
      />
    </div>
  );
}