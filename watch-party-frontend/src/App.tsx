import { Toaster } from 'react-hot-toast';
import { AppRouter } from './router/AppRouter';

function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#111217',
            color: '#f4f4f5',
            border: '1px solid #25262d',
            fontSize: '13px',
          },
          success: { iconTheme: { primary: '#00E5FF', secondary: '#09090B' } },
          error: { iconTheme: { primary: '#ef4444', secondary: '#09090B' } },
        }}
      />
      <AppRouter />
    </>
  );
}

export default App;
