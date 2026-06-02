import { BrowserRouter } from "react-router";
import type { ProviderProps } from "./type";

interface RouterProps extends ProviderProps {}

const RouterProvider = ({ children }: RouterProps) => {
  return <BrowserRouter>{children}</BrowserRouter>;
};

export default RouterProvider;
