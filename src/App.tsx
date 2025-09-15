import { ThemeProvider } from './tokens/vanilla-extract/index';
import { Dashboard } from './components/Dashboard';
import './styles/global.css';

function App() {
  return (
    <ThemeProvider defaultTheme="light-default-base">
      <Dashboard />
    </ThemeProvider>
  );
}

export default App;
