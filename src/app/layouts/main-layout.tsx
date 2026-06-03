import Container from "@/shared/components/container";
import Footer from "@/shared/components/footer";
import Header from "@/shared/components/header";
import type { LayoutProps } from "./type";

interface MainLayoutProps extends LayoutProps {}

const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <Container>
      <Header />
      {children}
      <Footer />
    </Container>
  );
};

export default MainLayout;
