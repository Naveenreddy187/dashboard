import DashboardLayout from "../layouts/DashboardLayout";

import ProfileSettings from "../components/settings/ProfileSettings";

import NotificationSettings from "../components/settings/NotificationSettings";

import AppearanceSettings from "../components/settings/AppearanceSettings";

import SecuritySettings from "../components/settings/SecuritySettings";
import ProfileUpload from "../components/dashboard/ProfileUpload";
const Settings = () => {
  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* PAGE TITLE */}

        <div>
          <h1 className="text-3xl font-bold dark:text-white">
            Settings
          </h1>

          <p className="text-gray-500 dark:text-gray-300 mt-2">
            Manage your dashboard preferences
          </p>
        </div>

        {/* SETTINGS GRID */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ProfileSettings />

          <NotificationSettings />

          <AppearanceSettings />

          <SecuritySettings />
         
        </div>
      </div>
    </DashboardLayout>
    
  );
};

export default Settings;