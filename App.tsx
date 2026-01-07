
import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { AppRoute, VideoAsset } from './types';
import { Landing } from './pages/Landing';
import { Discover } from './pages/Discover';
import { Watch } from './pages/Watch';
import { Studio } from './pages/Studio';
import { DUMMY_VIDEOS } from './constants';

const App: React.FC = () => {
  const [route, setRoute] = useState<AppRoute>(AppRoute.LANDING);
  const [selectedVideo, setSelectedVideo] = useState<VideoAsset>(DUMMY_VIDEOS[0]);

  const renderContent = () => {
    switch (route) {
      case AppRoute.LANDING:
        return <Landing setRoute={setRoute} />;
      case AppRoute.DISCOVER:
        return <Discover setRoute={setRoute} onSelectVideo={setSelectedVideo} />;
      case AppRoute.WATCH:
        return <Watch video={selectedVideo} />;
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
