import { currentUser, User } from "@clerk/nextjs/server";

const ProfilePage = async () => {
  const user = await currentUser();

  if (!user) {
    return null;
  }

  return (
    <div>
      {user?.firstName} -- {user?.lastName}
      {user?.primaryEmailAddress?.emailAddress}
    </div>
  );
};

export default ProfilePage;
