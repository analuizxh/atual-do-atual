import { Link } from 'react-router-dom';
import '../styles/global.css';

export default function TestPages() {
  const pages = [
    { path: '/', name: 'Login' },
    { path: '/register', name: 'Register' },
    { path: '/dashboard', name: 'Dashboard' },
    { path: '/clientes', name: 'Clientes' },
    { path: '/clientes/novo', name: 'Novo Cliente' },
    { path: '/clientes/editar/1', name: 'Editar Cliente' },
    { path: '/enderecos', name: 'Endereços' },
    { path: '/medicoes', name: 'Medições' },
    { path: '/medicoes/nova', name: 'Agendar Medição' },
    { path: '/medicoes/concluidas', name: 'Medições Concluídas' },
    { path: '/enderecos/listar', name: 'Listar Endereços' },
    { path: '/produtos', name: 'Produtos' },
    { path: '/produtos/novo', name: 'Novo Produto' },
    { path: '/produtos/editar/1', name: 'Editar Produto' },
  ];

  return (
    <div style={styles.container}>
      <h1>🧪 Visualizador de Páginas</h1>
      <p>Clique em qualquer página para visualizar:</p>
      
      <div style={styles.grid}>
        {pages.map((page) => (
          <Link key={page.path} to={page.path} style={styles.link}>
            <div style={styles.card}>
              {page.name}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '40px 20px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f5f5f5',
    minHeight: '100vh'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
    gap: '15px',
    marginTop: '20px'
  },
  link: {
    textDecoration: 'none'
  },
  card: {
    padding: '20px',
    backgroundColor: '#007bff',
    color: 'white',
    borderRadius: '8px',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    border: '2px solid #0056b3',
    fontWeight: 'bold',
    ':hover': {
      backgroundColor: '#0056b3'
    }
  }
};
