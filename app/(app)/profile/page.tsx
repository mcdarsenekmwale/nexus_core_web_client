'use client';

import { useState, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';
import UsersHeader from '../../../components/users/UsersHeader';
import UsersStats from '../../../components/users/UsersStats';
import UsersList from '../../../components/users/UsersList';
import UserFormModal from '../../../components/users/modals/UserFormModal';
import UserProfileOffCanvas from '../../../components/users/offcanvas/UserProfileOffCanvas';
import { User, UserStatus } from '../../../types/User';

export default function UsersPage() {
  const { user: currentUser } = useUser();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [showUserForm, setShowUserForm] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [filters, setFilters] = useState({
    role: '',
    status: '',
    departmentId: '',
    search: ''
  });

  /**
   * Fetch users from API
   */
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const queryParams = new URLSearchParams(filters);

      const response = await fetch(`/api/users?${queryParams}`);
      
      if (response.ok) {
        const data = await response.json();
        setUsers(data.users || []);
      } else {
        throw new Error('Failed to fetch users');
      }
    } catch (error) {
      console.error('Error fetching users:', error);
      setUsers(getMockUsers());
    } finally {
      setLoading(false);
    }
  };

  /**
   * Get mock users for demo
   */
  const getMockUsers = (): User[] => [
    {
      id: '1',
      clerkId: 'user_1',
      email: 'alex.johnson@example.com',
      firstName: 'Alex',
      lastName: 'Johnson',
      role: 'admin',
      status: 'active',
      departmentId: 'Engineering',
      jobTitle: 'Lead Developer',
      phone: '+1 (555) 123-4567',
      avatar: 'AJ',
      joinDate: new Date('2023-01-15'),
      lastActive: new Date('2024-01-28'),
      totalTasks: 42,
      completedTasks: 38,
      attendanceRate: 95,
      performanceScore: 92,
      skills: ['React', 'TypeScript', 'Node.js', 'AWS'],
      projects: ['Website Redesign', 'Mobile App']
    },
    {
      id: '2',
      clerkId: 'user_2',
      email: 'sarah.williams@example.com',
      firstName: 'Sarah',
      lastName: 'Williams',
      role: 'manager',
      status: 'active',
      departmentId: 'Design',
      jobTitle: 'Design Director',
      phone: '+1 (555) 234-5678',
      avatar: 'SW',
      joinDate: new Date('2023-03-20'),
      lastActive: new Date('2024-01-27'),
      totalTasks: 28,
      completedTasks: 26,
      attendanceRate: 98,
      performanceScore: 88,
      skills: ['Figma', 'UI/UX', 'Prototyping', 'User Research'],
      projects: ['Website Redesign', 'Brand Identity']
    },
    {
      id: '3',
      clerkId: 'user_3',
      email: 'michael.chen@example.com',
      firstName: 'Michael',
      lastName: 'Chen',
      role: 'employee',
      status: 'active',
      departmentId: 'Engineering',
      jobTitle: 'Full Stack Developer',
      phone: '+1 (555) 345-6789',
      avatar: 'MC',
      joinDate: new Date('2023-06-10'),
      lastActive: new Date('2024-01-26'),
      totalTasks: 35,
      completedTasks: 32,
      attendanceRate: 92,
      performanceScore: 85,
      skills: ['Python', 'Django', 'PostgreSQL', 'Docker'],
      projects: ['Mobile App', 'API Development']
    },
    {
      id: '4',
      clerkId: 'user_4',
      email: 'emma.garcia@example.com',
      firstName: 'Emma',
      lastName: 'Garcia',
      role: 'employee',
      status: 'inactive',
      departmentId: 'Marketing',
      jobTitle: 'Marketing Specialist',
      phone: '+1 (555) 456-7890',
      avatar: 'EG',
      joinDate: new Date('2023-02-15'),
      lastActive: new Date('2023-12-15'),
      totalTasks: 18,
      completedTasks: 15,
      attendanceRate: 87,
      performanceScore: 78,
      skills: ['SEO', 'Content Strategy', 'Analytics', 'Social Media'],
      projects: ['Marketing Campaign', 'Brand Awareness']
    },
    {
      id: '5',
      clerkId: 'user_5',
      email: 'david.kim@example.com',
      firstName: 'David',
      lastName: 'Kim',
      role: 'employee',
      status: 'active',
      departmentId: 'Sales',
      jobTitle: 'Sales Executive',
      phone: '+1 (555) 567-8901',
      avatar: 'DK',
      joinDate: new Date('2023-08-05'),
      lastActive: new Date('2024-01-28'),
      totalTasks: 22,
      completedTasks: 20,
      attendanceRate: 96,
      performanceScore: 90,
      skills: ['CRM', 'Negotiation', 'Client Relations', 'Sales Strategy'],
      projects: ['Sales Expansion', 'Client Onboarding']
    },
    {
      id: '6',
      clerkId: 'user_6',
      email: 'lisa.martinez@example.com',
      firstName: 'Lisa',
      lastName: 'Martinez',
      role: 'employee',
      status: 'on-leave',
      departmentId: 'HR',
      jobTitle: 'HR Specialist',
      phone: '+1 (555) 678-9012',
      avatar: 'LM',
      joinDate: new Date('2023-04-12'),
      lastActive: new Date('2024-01-20'),
      totalTasks: 16,
      completedTasks: 14,
      attendanceRate: 90,
      performanceScore: 82,
      skills: ['Recruitment', 'Employee Relations', 'Training', 'Compliance'],
      projects: ['Employee Engagement', 'Policy Update']
    }
  ];

  useEffect(() => {
    fetchUsers();
  }, [filters]);

  /**
   * Handle user creation
   */
  const handleCreateUser = async (userData: any) => {
    try {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData)
      });

      if (response.ok) {
        const newUser = await response.json();
        setUsers(prev => [newUser, ...prev]);
        setShowUserForm(false);
        return true;
      } else {
        throw new Error('Failed to create user');
      }
    } catch (error) {
      console.error('Error creating user:', error);
      return false;
    }
  };

  /**
   * Handle user update
   */
  const handleUpdateUser = async (userId: string, updates: any) => {
    try {
      const response = await fetch(`/api/users/${userId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });

      if (response.ok) {
        const updatedUser = await response.json();
        setUsers(prev => prev.map(user => 
          user.id === userId ? updatedUser : user
        ));
        setSelectedUser(null);
        return true;
      } else {
        throw new Error('Failed to update user');
      }
    } catch (error) {
      console.error('Error updating user:', error);
      return false;
    }
  };

  /**
   * Handle user deletion
   */
  const handleDeleteUser = async (userId: string) => {
    try {
      const response = await fetch(`/api/users/${userId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setUsers(prev => prev.filter(user => user.id !== userId));
        return true;
      } else {
        throw new Error('Failed to delete user');
      }
    } catch (error) {
      console.error('Error deleting user:', error);
      return false;
    }
  };

  /**
   * Handle status change
   */
  const handleStatusChange = async (userId: string, newStatus: UserStatus) => {
    await handleUpdateUser(userId, { status: newStatus });
  };

  /**
   * Open user profile
   */
  const handleViewProfile = (user: User) => {
    setSelectedUser(user);
    setShowProfileModal(true);
  };

  /**
   * Open user form for editing
   */
  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setShowUserForm(true);
  };

  /**
   * Close forms/modals
   */
  const handleCloseForms = () => {
    setShowUserForm(false);
    setShowProfileModal(false);
    setSelectedUser(null);
  };

  if (loading && users.length === 0) {
    return (
      <div className="nexus-core-app">
        <div className="min-h-screen bg-light">
          <div className="container-fluid py-3">
            <div className="d-flex justify-content-center align-items-center" style={{ height: '400px' }}>
              <div className="text-center">
                <div className="spinner-border text-primary mb-3" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <div className="text-muted">Loading users...</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="nexus-core-app">
      <div className="min-h-screen bg-light">
        <div className="container-fluid py-3">
          {/* Page Header */}
          <UsersHeader 
            userCount={users.length}
            onFilterChange={setFilters}
            onCreateUser={() => setShowUserForm(true)}
          />

          {/* Users Stats */}
          <UsersStats users={users} />

          {/* Users List */}
          <UsersList 
            users={users}
            currentUserId={currentUser?.id}
            onStatusChange={handleStatusChange}
            onViewProfile={handleViewProfile}
            onEditUser={handleEditUser}
            onDeleteUser={handleDeleteUser}
          />

          {/* User Form Modal */}
          <UserFormModal 
            show={showUserForm}
            user={selectedUser}
            onSubmit={selectedUser ? 
              (data) => handleUpdateUser(selectedUser.id, data) : 
              handleCreateUser
            }
            onClose={handleCloseForms}
          />

          {/* User Profile Modal */}
          <UserProfileOffCanvas 
            show={showProfileModal}
            user={selectedUser}
            onClose={handleCloseForms}
            onEdit={() => {
              setShowProfileModal(false);
              setShowUserForm(true);
            }}
          />
        </div>
      </div>
    </div>
  );
}