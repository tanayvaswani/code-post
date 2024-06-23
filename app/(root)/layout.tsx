const FeedLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="md:max-w-screen-xl md:mx-auto">
      {/* <Sidebar /> */}

      <div>{children}</div>
    </div>
  );
};

export default FeedLayout;
