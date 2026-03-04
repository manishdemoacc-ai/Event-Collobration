import { RouterProvider } from 'react-router';
import { router } from './routes';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { DataProvider } from './contexts/DataContext';
import { Toaster } from './components/ui/sonner';

function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <DataProvider>
          <RouterProvider router={router} />
          <Toaster />
        </DataProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;