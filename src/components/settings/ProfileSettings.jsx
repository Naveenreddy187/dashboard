const ProfileSettings = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6">
      <h2 className="text-2xl font-bold dark:text-white mb-6">
        Profile Settings
      </h2>

      <div className="space-y-4">
        <input
          type="text"
          placeholder="Full Name"
          className="w-full border dark:border-gray-700 dark:bg-gray-700 dark:text-white p-3 rounded-xl"
        />

        <input
          type="email"
          placeholder="Email Address"
          className="w-full border dark:border-gray-700 dark:bg-gray-700 dark:text-white p-3 rounded-xl"
        />

        <button className="bg-blue-600 text-white px-6 py-3 rounded-xl">
          Save Profile
        </button>
      </div>
    </div>
  );
};

export default ProfileSettings;