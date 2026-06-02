import React from "react";
import "./style.css";

interface ContainerProps {
  children: React.ReactNode;
}

const Container = ({ children }: ContainerProps) => {
  return (
    <div className="box">
      <div className="container">{children}</div>
    </div>
  );
};

export default Container;
