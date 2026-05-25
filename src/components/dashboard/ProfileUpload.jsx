import { useProfile } from "../../context/ProfileContext";

const ProfileUpload = () => {
  const {
    profileImage,
    setProfileImage,
  } = useProfile();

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
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6">
      <h2 className="text-2xl font-bold dark:text-white mb-5">
        Profile Picture
      </h2>

      <div className="flex flex-col items-center gap-5">
        <img
          src={
            profileImage ||
            "https://via.placeholder.com/120"
          }
          alt="Profile"
          className="w-32 h-32 rounded-full object-cover border-4 border-blue-500"
        />

        <input
          type="file"
          accept="image/*"
          onChange={
            handleImageChange
          }
          className="dark:text-white"
        />
      </div>
    </div>
  );
};

export default ProfileUpload;