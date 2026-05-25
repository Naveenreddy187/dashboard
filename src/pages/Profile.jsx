import DashboardLayout from "../layouts/DashboardLayout";

import { useProfile } from "../context/ProfileContext";

const Profile = () => {
  const {
    profileImage,
    setProfileImage,
  } = useProfile();

  // IMAGE CHANGE

  const handleImageChange = (
    e
  ) => {
    const file =
      e.target.files[0];

    if (file) {
      const reader =
        new FileReader();

      reader.onloadend = () => {
        setProfileImage(
          reader.result
        );
      };

      reader.readAsDataURL(file);
    }
  };

  return (
    <DashboardLayout>
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-8 max-w-2xl">
        <div className="flex flex-col items-center">
          {/* PROFILE IMAGE */}

          <img
            src={
              profileImage ||
              "https://via.placeholder.com/150"
            }
            alt="Profile"
            className="w-36 h-36 rounded-full object-cover border-4 border-blue-500"
          />

          {/* CHANGE BUTTON */}

          <label className="mt-5 bg-blue-600 text-white px-5 py-2 rounded-xl cursor-pointer hover:bg-blue-700">
            Change Profile Picture

            <input
              type="file"
              accept="image/*"
              onChange={
                handleImageChange
              }
              hidden
            />
          </label>

          {/* DETAILS */}

          <h1 className="text-3xl font-bold mt-6 dark:text-white">
            Naveen Reddy
          </h1>

          <p className="text-gray-500 dark:text-gray-300 mt-2">
            Frontend Developer
          </p>

          {/* INFO */}

          <div className="mt-8 w-full space-y-4">
            <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-xl">
              <p className="font-semibold dark:text-white">
                Email
              </p>

              <p className="text-gray-500 dark:text-gray-300">
                naveen@gmail.com
              </p>
            </div>

            <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-xl">
              <p className="font-semibold dark:text-white">
                Role
              </p>

              <p className="text-gray-500 dark:text-gray-300">
                Productivity Dashboard User
              </p>
            </div>

            <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-xl">
              <p className="font-semibold dark:text-white">
                Joined
              </p>

              <p className="text-gray-500 dark:text-gray-300">
                May 2026
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Profile;