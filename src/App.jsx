import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// 🧩 Componentes
import Layout from './components/Layout';
import { PedidoProvider } from './context/PedidoContext';

// 📄 Páginas
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import PersonalizarPizza from './pages/PersonalizarPizza';
import PizzaCard from './pages/PizzaCard';
import PedidoCompleto from './pages/PedidoCompleto';
import AuthPage from './pages/AuthPage'; // 👈 nueva importación

// 🎨 Estilos
import './assets/style/home.css';
import './assets/style/contacto.css';
import './assets/style/aboutus.css';
import './assets/style/PizzaCard.css';
import './assets/style/registro.css';
import './assets/style/PedidoCompleto.css';
import './assets/style/PersonalizarPizza.css';
import './App.css';

function App() {
  return (
    <PedidoProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/quienes-somos" element={<AboutUs />} />
            <Route path="/contacto" element={<Contact />} />
            <Route path="/pizzas" element={<PizzaCard />} />
            <Route path="/personalizarpizzas" element={<PersonalizarPizza />} />
            <Route path="/pedido" element={<PedidoCompleto />} />
            <Route path="/auth" element={<AuthPage />} /> {/* 👈 nueva ruta */}
          </Routes>
        </Layout>
      </Router>
    </PedidoProvider>
  );
}

export default App;
