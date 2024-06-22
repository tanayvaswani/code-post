import { UserButton } from "@clerk/nextjs";

import prismadb from "@/lib/prismadb";

const HomePage = async () => {
  // Fetch posts here and keep showing them accordingly

  const posts = await prismadb.post.findMany({});

  return (
    <div>
      <UserButton />

      {posts.map((post, index) => (
        // TODO: Put post card here
        <div key={index}>{post.content}</div>
      ))}
    </div>
  );
};

export default HomePage;
