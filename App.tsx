
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { AppRoute } from './types';
import { Landing } from './pages/Landing';
import { Studio } from './pages/Studio';

const App: React.FC = () => {
  const [route, setRoute] = useState<AppRoute>(AppRoute.LANDING);

  const renderContent = () => {
    switch (route) {
      case AppRoute.LANDING:
        return <Landing setRoute={setRoute} />;
      case AppRoute.STUDIO:
        return <Studio />;
      default:
        return <Landing setRoute={setRoute} />;
    }
  };

  return (
    <Layout currentRoute={route} setRoute={setRoute}>
      {renderContent()}
    </Layout>
  );
};

export default App;
