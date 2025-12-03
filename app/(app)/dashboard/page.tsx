'use client';

import { useEffect, useState } from 'react';
import { useUser } from '@clerk/nextjs';
import { Ticket } from '@nexuscore/shared-types';
import StatsGrid from '../../../components/dashboard/StatsGrid';
import RecentTickets from '../../../components/dashboard/RecentTickets';
import QuickActions from '../../../components/dashboard/QuickActions';
import TeamActivity from '../../../components/dashboard/TeamActivity';
import { DashboardStats } from '../../../types/Dashboard';
import { Activity } from '../../../types/Activity';

export default function DashboardPage() {
  const { user } = useUser();
  const [stats, setStats] = useState<DashboardStats>({
    pendingTickets: 0,
    teamMembers: 0,
    activeProjects: 0,
    upcomingLeaves: 0
  });
  
  const [teamActivity, setTeamActivity] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [recentTickets, setRecentTickets] = useState<Ticket[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);

      const [statsRes, ticketsRes, activityRes] = await Promise.all([
        fetch('/api/dashboard/stats'),
        fetch('/api/dashboard/tickets?limit=5'),
        fetch('/api/dashboard/activity')
      ]);

      if (!statsRes.ok) throw new Error('Failed to fetch stats');
      if (!ticketsRes.ok) throw new Error('Failed to fetch tickets');
      if (!activityRes.ok) throw new Error('Failed to fetch activity');

      const [stats, tickets, activity] = await Promise.all([
        statsRes.json(),
        ticketsRes.json(),
        activityRes.json()
      ]);
  
      setStats(stats.data);
      setRecentTickets(tickets.data || []);
      setTeamActivity(activity.data || []);
      
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
      setError('Failed to load dashboard data');
      
      // Fallback to mock data
      setStats({
        pendingTickets: 12,
        teamMembers: 47,
        activeProjects: 8,
        upcomingLeaves: 5
      });
      
      setTeamActivity([]);
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    fetchDashboardData();
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '400px' }}>
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <div className="text-muted">Loading your dashboard...</div>
        </div>
      </div>
    );
  }


  if (error && recentTickets.length === 0) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '400px' }}>
        <div className="text-center">
          <div className="text-danger mb-3">
            <i className="bi bi-exclamation-triangle fs-1"></i>
          </div>
          <h5 className="text-dark mb-2">Unable to load dashboard</h5>
          <p className="text-muted mb-3">{error}</p>
          <button onClick={handleRetry} className="btn btn-primary">
            <i className="bi bi-arrow-clockwise me-2"></i>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Welcome Header */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h3 className="h5 text-color mb-1">
                Good morning, <span className="text-gradient">{user?.firstName}</span>!
              </h3>
              <p className="small text-muted mb-0">
                Here's what's happening with your organization today.
              </p>
            </div>
            <div className="text-end d-none d-md-block">
              <div className="text-xs text-muted">Last updated</div>
              <div className="fw-lightbold text-sm">{new Date().toLocaleTimeString()}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <StatsGrid stats={stats} />

      {/* Main Content Grid */}
      <div className="row">
        {/* Left Column */}
        <div className="col-lg-8">
          <div className="row">
            <div className="col-12 mb-4">
              <RecentTickets tickets={recentTickets} />
            </div>
            <div className="col-12">
              <TeamActivity activities={teamActivity} />
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="col-lg-4">
          <div className="row">
            <div className="col-12 mb-4">
              <QuickActions />
            </div>
            <div className="col-12">
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}