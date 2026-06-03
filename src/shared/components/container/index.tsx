import React from "react";

interface ContainerProps {
  children: React.ReactNode;
}

const Container = ({ children }: ContainerProps) => {
  return (
    <div className="flex justify-center">
      <div className="w-full max-w-250">{children}</div>
    </div>
  );
};

export default Container;
