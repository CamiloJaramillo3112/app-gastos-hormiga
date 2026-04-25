import AppRouter from './routes/AppRouter.jsx';
import Navbar from './components/Navbar.jsx';

function App() {
  return (
    <>
      <Navbar />
      <main className="app-container">
        <AppRouter />
      </main>
    </>
  );
}

export default App;
