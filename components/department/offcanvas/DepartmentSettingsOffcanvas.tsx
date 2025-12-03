import { useState } from 'react';
import { Offcanvas, Nav } from 'react-bootstrap';
import { Department } from '../../../types/Department';
import GeneralSettings from '../sections/GeneralSettings';
import MemberManagement from '../sections/MemberManagement';
import RoleManagement from '../sections/RoleManagement';

interface TeamSettingsOffcanvasProps {
  show: boolean;
  onHide: () => void;
  department: Department | null;
}

type SettingsTab = 'general' | 'members' | 'roles';

export default function TeamSettingsOffcanvas({ 
  show, 
  onHide, 
  department 
}: TeamSettingsOffcanvasProps) {
  const [activeTab, setActiveTab] = useState<SettingsTab>('general');
  const [loading, setLoading] = useState(false);

  const handleSaveSettings = async (settings: any) => {
    setLoading(true);
    try {
      // Save settings to API
      await fetch('/api/team/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      });
    } finally {
      setLoading(false);
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return <GeneralSettings department={department} onSave={handleSaveSettings} />;
      case 'members':
        return <MemberManagement department={department} />;
      case 'roles':
        return <RoleManagement department={department} />;
      default:
        return null;
    }
  };

  return (
    <Offcanvas  show={show} onHide={onHide} placement="end" renderStaticNode={true} style={{width: '40%'}}> 
      <Offcanvas.Header closeButton className="border-0">
        <Offcanvas.Title>
          {department ? `${department.name} Settings` : 'Team Settings'}
        </Offcanvas.Title>
      </Offcanvas.Header>
      
      <Offcanvas.Body className="p-0">
        <div className="d-flex h-100 row">
          {/* Settings Navigation */}
          <div className="border-end col-lg-4" style={{  }}>
            <Nav variant="pills" className="flex-column p-3">
              <Nav.Item>
                <Nav.Link 
                  active={activeTab === 'general'}
                  onClick={() => setActiveTab('general')}
                  className="mb-2 rounded-1"
                >
                  <i className="bi bi-gear me-2"></i>
                  General
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link 
                  active={activeTab === 'members'}
                  onClick={() => setActiveTab('members')}
                  className="mb-2"
                >
                  <i className="bi bi-people me-2"></i>
                  Members
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link 
                  active={activeTab === 'roles'}
                  onClick={() => setActiveTab('roles')}
                  className="mb-2"
                >
                  <i className="bi bi-shield me-2"></i>
                  Roles & Permissions
                </Nav.Link>
              </Nav.Item>
            </Nav>
          </div>
          
          {/* Settings Content */}
          <div className="flex-grow-1 p-4 col-lg-8">
            {renderTabContent()}
          </div>
        </div>
      </Offcanvas.Body>
    </Offcanvas>
  );
}