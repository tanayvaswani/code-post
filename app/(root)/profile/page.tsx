import { currentUser, User } from "@clerk/nextjs/server";
import Image from "next/image";

const ProfilePage = async () => {
  const user = await currentUser();

  if (!user) {
    return null;
  }

  return (
    <div>
      {user?.firstName} -- {user?.lastName}
      {user?.primaryEmailAddress?.emailAddress}
      {user.hasImage && (
        <Image
          src={user.imageUrl}
          alt="profile-image"
          height={200}
          width={200}
        />
      )}
    </div>
  );
};

export default ProfilePage;
