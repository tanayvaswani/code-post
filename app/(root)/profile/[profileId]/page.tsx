const UserProfilePage = ({
  params,
}: {
  params: {
    profileId: string;
  };
}) => {
  return (
    <div>
      <h1>Profile Id: {params.profileId}</h1>
    </div>
  );
};

export default UserProfilePage;
