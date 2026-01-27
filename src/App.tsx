import Footer from './components/Footer';
import Header from './components/Header';
import Main from './components/Main';

function App() {
  return (
    <div className="min-h-screen flex flex-col selection:bg-primary/30 text-sm">
      <Header />
      <Main />
      <Footer />
    </div>
  );
}

export default App;
