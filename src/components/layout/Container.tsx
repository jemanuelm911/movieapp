const Container = ({
  className = "",
  children,
}: Readonly<{
  className?: string;
  children: React.ReactNode;
}>) => {
  return (
    <div className={`mx-auto w-full max-w-360 px-4 lg:px-10 ${className}`}>
      {children}
    </div>
  );
};

export default Container;
