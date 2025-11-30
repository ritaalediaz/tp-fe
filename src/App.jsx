import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// 🧩 Componentes
import Layout from './components/Layout';
import { PedidoProvider } from './context/PedidoContext';
import Header from './components/Header';
import Footer from './components/Footer';
<<<<<<< HEAD:src/App.jsx
=======
import ProtectedRoute from './components/ProtectedRoute'; // 👈 nuevo import
>>>>>>> 3967e8ca33bd4c4f6418e3c102003b19d9dc6212:pizza-conmigo/src/App.jsx

// 📄 Páginas
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import PersonalizarPizza from './pages/PersonalizarPizza';
import PizzaCard from './pages/PizzaCard';
import PedidoCompleto from './pages/PedidoCompleto';
import CrudUsuarios from './pages/CrudUsuarios'; 
import IniciarSesion from "./pages/IniciarSesion";

// 🎨 Estilos
import './assets/style/home.css';
import './assets/style/contacto.css';
import './assets/style/aboutus.css';
import './assets/style/PizzaCard.css';
import './assets/style/Registro.css';
import './assets/style/header.css';
import './assets/style/footer.css';
import './App.css';

function App() {
  return (
    <PedidoProvider>
      <Router>
        <Layout>
          <Routes>
<<<<<<< HEAD:src/App.jsx
=======
            {/* Rutas públicas */}
>>>>>>> 3967e8ca33bd4c4f6418e3c102003b19d9dc6212:pizza-conmigo/src/App.jsx
            <Route path="/" element={<Home />} />
            <Route path="/quienes-somos" element={<AboutUs />} />
            <Route path="/contacto" element={<Contact />} />
            <Route path="/pizzas" element={<PizzaCard />} />
            <Route path="/personalizarpizzas" element={<PersonalizarPizza />} />
<<<<<<< HEAD:src/App.jsx
            <Route path="/pedido" element={<PedidoCompleto />} />
            <Route path="/usuarios" element={<CrudUsuarios />} />
            {/* 👇 Solo una ruta para login+registro */}
            <Route path="/iniciar-sesion" element={<IniciarSesion />} />

=======
            <Route path="/iniciar-sesion" element={<IniciarSesion />} />

            {/* Rutas protegidas */}
            <Route
              path="/pedido"
              element={
                <ProtectedRoute>
                  <PedidoCompleto />
                </ProtectedRoute>
              }
            />
            <Route
              path="/usuarios"
              element={
                <ProtectedRoute>
                  <CrudUsuarios />
                </ProtectedRoute>
              }
            />
>>>>>>> 3967e8ca33bd4c4f6418e3c102003b19d9dc6212:pizza-conmigo/src/App.jsx
          </Routes>
        </Layout>
      </Router>
    </PedidoProvider>
  );
}

export default App;