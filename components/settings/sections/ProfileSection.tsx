'use client';

import { useState, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';
import { apiClient } from '../../../lib/api-client';

export default function ProfileSection() {
  const { user } = useUser();
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    department: '',
    role: '',
    bio: '',
    timezone: 'UTC',
    language: 'en',
  });

  useEffect(() => {
    if (user) {
      setProfile(prev => ({
        ...prev,
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        email: user.primaryEmailAddress?.emailAddress || '',
      }));
      fetchProfileData();
    }
  }, [user]);

  const fetchProfileData = async () => {
    try {
      const data = await apiClient.get('/settings/profile');
      setProfile(prev => ({ ...prev, ...data }));
    } catch (error) {
      console.error('Failed to fetch profile:', error);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await apiClient.post('/settings/profile', profile);
      
      // Show success message
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'success', 
          message: 'Profile updated successfully' 
        }
      });
      window.dispatchEvent(event);
      
    } catch (error) {
      console.error('Failed to save profile:', error);
      
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'error', 
          message: 'Failed to update profile' 
        }
      });
      window.dispatchEvent(event);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="settings-section">
      <div className="section-header py-3">
        <div className="d-flex align-items-center">
          <div className="section-icon">
            <i className="bi bi-person"></i>
          </div>
          <div>
            <h3 className="section-title fs-6">Profile Information</h3>
            <p className="section-subtitle text-xs">Update your personal details and contact information</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSave} className="section-content">
        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label text-xs text-muted2 text-uppercase">First Name</label>
            <input
              type="text"
              name="firstName"
              className="form-control"
              value={profile.firstName}
              onChange={handleChange}
              required
            />
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label  text-xs text-muted2 text-uppercase">Last Name</label>
            <input
              type="text"
              name="lastName"
              className="form-control"
              value={profile.lastName}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label  text-xs text-muted2 text-uppercase">Email Address</label>
            <input
              type="email"
              name="email"
              className="form-control"
              value={profile.email}
              onChange={handleChange}
              required
            />
            <small className="text-muted">Primary contact email</small>
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label  text-xs text-muted2 text-uppercase">Phone Number</label>
            <input
              type="tel"
              name="phone"
              className="form-control"
              value={profile.phone}
              onChange={handleChange}
              placeholder="+1 (555) 123-4567"
            />
          </div>
        </div>

        <div className="row">
          <div className="col-md-6 mb-3">
            <label className="form-label  text-xs text-muted2 text-uppercase">Department</label>
            <select
              name="department"
              className="form-select"
              value={profile.department}
              onChange={handleChange}
            >
              <option value="">Select Department</option>
              <option value="engineering">Engineering</option>
              <option value="design">Design</option>
              <option value="marketing">Marketing</option>
              <option value="sales">Sales</option>
              <option value="support">Support</option>
              <option value="hr">Human Resources</option>
            </select>
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label  text-xs text-muted2 text-uppercase">Role</label>
            <input
              type="text"
              name="role"
              className="form-control"
              value={profile.role}
              onChange={handleChange}
              placeholder="e.g., Software Engineer"
            />
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label  text-xs text-muted2 text-uppercase">Bio</label>
          <textarea
            name="bio"
            className="form-control"
            rows={3}
            value={profile.bio}
            onChange={handleChange}
            placeholder="Tell us a bit about yourself..."
            maxLength={250}
          />
          <small className="text-muted">
            {profile.bio.length}/250 characters
          </small>
        </div>

        <div className="d-flex justify-content-end">
          <button 
            type="submit" 
            className="btn btn-primary btn-sm"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                Saving...
              </>
            ) : (
              'Save Profile'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}