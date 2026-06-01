import React from 'react';
import { StatusBar } from 'react-native';
import { TestHarnessScreen } from './src/TestHarnessScreen';

const App: React.FC = () => (
  <>
    <StatusBar barStyle="light-content" />
    <TestHarnessScreen />
  </>
);

export default App;
