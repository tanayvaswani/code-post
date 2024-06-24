import CreatePost from "@/components/create-post";
import { currentUser, User } from "@clerk/nextjs/server";
import Image from "next/image";

const ProfilePage = async () => {
  const user = await currentUser();

  if (!user) {
    return null;
  }

  return (
    <div className="flex flex-col items-start justify-center">
      {/* User Info */}
      <div className="flex items-center gap-2 md:gap-4">
        {/* Display Picture */}
        <div className="">
          {user.hasImage && (
            <Image
              className="rounded-full shadow-md p-3"
              src={user.imageUrl}
              alt="display-picture"
              height={150}
              width={150}
            />
          )}
        </div>

        {/* Name & Other Info */}
        <div className="flex flex-col items-start gap-2">
          <h1 className="text-2xl md:text-3xl font-semibold">
            {user.fullName}
          </h1>

          <p className="text-zinc-400 font-semibold">
            {user.primaryEmailAddress?.emailAddress}
          </p>
        </div>
      </div>

      {/* Posts (both public & private) */}
      <div className="my-16">
        {/* Map posts array here */}
        <CreatePost />
      </div>
    </div>
  );
};

export default ProfilePage;
