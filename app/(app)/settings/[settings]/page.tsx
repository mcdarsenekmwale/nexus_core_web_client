import React from "react";

import SecuritySection from '../../../../components/settings/sections/SecuritySection';
import NotificationsSection from '../../../../components/settings/sections/NotificationsSection';
import PreferencesSection from '../../../../components/settings/sections/PreferencesSection';
import DepartmentSettingsSection from '../../../../components/settings/sections/DepartmentSettingsSection';
import ApiKeysSection from '../../../../components/settings/sections/ApiKeysSection';
import BillingSection from "../../../../components/settings/sections/BillingSection";
import IntegrationsSection from "../../../../components/settings/sections/IntegrationsSection";
import AuditLogSection from "../../../../components/settings/sections/AuditLogSection";


interface PageProps {
    params: Promise<{ settings: string }>;
  }

export default function Page({params}: PageProps) {

    const {settings} = React.use(params);

    const getViewSection = () =>{

        switch (settings) {
            case 'security':
                return  <SecuritySection />;
            case 'notifications':
                return <NotificationsSection />;
            case 'preferences':
                return <PreferencesSection />;
            case 'department':
                return  <DepartmentSettingsSection />;
                
            case 'billing':
                return <BillingSection/>;
            case 'integrations':
                return <IntegrationsSection/>;
            case 'api':
                return <ApiKeysSection />;
            case 'audit':
                return <AuditLogSection/>;
            default:
                break;
        }
    }

    return (
        <div className="">
            {getViewSection()}
        </div>
    );
}