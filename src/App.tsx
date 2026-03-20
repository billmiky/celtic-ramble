/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Screen } from './types';
import TopAppBar from './components/TopAppBar';
import BottomNavBar from './components/BottomNavBar';
import HomeScreen from './screens/HomeScreen';
import ExploreScreen from './screens/ExploreScreen';
import MapScreen from './screens/MapScreen';
import DetailScreen from './screens/DetailScreen';
import CocktailScreen from './screens/CocktailScreen';
import ItineraryScreen from './screens/ItineraryScreen';
import LogbookScreen from './screens/LogbookScreen';
import LogisticsScreen from './screens/LogisticsScreen';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedDestinationId, setSelectedDestinationId] = useState<string | null>(null);

  const handleSelectDestination = (id: string) => {
    setSelectedDestinationId(id);
    setCurrentScreen('detail');
  };

  const handleBack = () => {
    setCurrentScreen('explore');
    setSelectedDestinationId(null);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen onStart={() => setCurrentScreen('explore')} />;
      case 'explore':
        return <ExploreScreen onSelectDestination={handleSelectDestination} />;
      case 'map':
        return <MapScreen />;
      case 'detail':
        return <DetailScreen onBack={handleBack} />;
      case 'cocktail':
        return <CocktailScreen />;
      case 'itinerary':
        return <ItineraryScreen />;
      case 'logbook':
        return <LogbookScreen />;
      case 'logistics':
        return <LogisticsScreen />;
      default:
        return <HomeScreen onStart={() => setCurrentScreen('explore')} />;
    }
  };

  return (
    <div className="min-h-screen bg-surface">
      <TopAppBar title={currentScreen === 'detail' ? 'Location Detail' : 'Issue No. 01: The Highlands'} />
      
      <main>
        {renderScreen()}
      </main>

      <BottomNavBar 
        currentScreen={currentScreen === 'detail' ? 'explore' : currentScreen} 
        onScreenChange={setCurrentScreen} 
      />
    </div>
  );
}
