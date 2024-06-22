const FeedLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      {/* <Sidebar /> */}

      <div>{children}</div>
    </div>
  );
};

export default FeedLayout;
