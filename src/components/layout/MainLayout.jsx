import { Outlet } from 'react-router-dom';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import Container from '../common/Container.jsx';

function MainLayout() {
  return (
    <div className="app">
      <Header />
      <main className="main">
        <Container>
          <Outlet />
        </Container>
      </main>
      <Footer />
    </div>
  );
}

export default MainLayout;
