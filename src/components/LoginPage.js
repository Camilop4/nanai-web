import React, { useState } from 'react';
import './LoginPage.css';
import axios from 'axios';

// Importa las imágenes
import adminIcon from '../assests/admin_icon.gif';
import sellerIcon from '../assests/seller_icon.gif';
import defaultIcon from '../assests/perfil.gif'; // Usaremos perfil como el icono por defecto
import clientIcon from '../assests/default_role_icon.png';

function LoginPage() {

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');


  // 1. Estado para los campos del formulario
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    selectedRole: '',
  });

  // 2. Función para manejar los cambios en los campos
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  // 3. Lógica para seleccionar la imagen correcta
  const getRoleImage = () => {
    switch (formData.selectedRole) {
      case 'Administrador':
        return adminIcon;
      case 'Vendedor':
      case 'Cliente':
        // Asumiendo que 'Cliente' usa el mismo icono de default
        return clientIcon;
      default:
        return defaultIcon;
    }
  };

  // 4. Lógica para manejar el envío del formulario
  const handleSubmit = async (event) => {
    event.preventDefault(); // Evita que la página se recargue
    setError('');
    setSuccess('');

    // Datos del formulario que se enviarán a Spring Boot
    const loginData = {
      username: username,
      password: password,
      role: role
    };

    try {
      const response = await axios.post('http://localhost:8081/api/login', loginData);

      // La respuesta de tu API es un string como "Login exitoso!".
      // Axios lo maneja de manera limpia.
      if (response.data === 'Login exitoso!') {
        setSuccess('¡Login exitoso! Redireccionando...'); // Establece el mensaje de éxito
      console.log('Login Exitoso:', response.data);
      // Puedes usar setTimeout para darle tiempo al usuario de ver el mensaje
      setTimeout(() => {
        // Aquí la redirección
        // window.location.href = '/dashboard';
      }, 2000); // Redirecciona después de 2 segundos
      } else {
        setError(response.data);
      }
    } catch (err) {
      // Si el servidor devuelve un error (ej. 401, 405, 500)
      if (err.response) {
        console.error('Error del servidor:', err.response.data);
        setError(err.response.data);
      } else {
        console.error('Error de conexión:', err.message);
        setError('No se pudo conectar con el servidor.');
      }
    }
  
  };

  

  return (
    <div className="login-page">
      <header className="login-header">
        <h2>Iniciar Sesión</h2>
      </header>
      <main className="login-form">
        <div className="role-icon-container">
          <img src={getRoleImage()} alt="Icono de rol" className="role-icon" />
        </div>
        
        {/* 5. Agrega el evento onSubmit al formulario */}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Usuario:</label>
            {/* 6. Enlaza el input al estado y al evento onChange */}
            <input
              type="text"
              id="username"
              name="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Contraseña:</label>
            {/* 7. Enlaza el input al estado y al evento onChange */}
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="role">Rol:</label>
            {/* 8. Enlaza el select al estado y al evento onChange */}
            <select
              id="role"
              name="selectedRole"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="" disabled>Selecciona un rol</option>
              <option value="Administrador">Administrador</option>
              <option value="Vendedor">Vendedor</option>
              <option value="Cliente">Cliente</option>
            </select>
          </div>
          <button type="submit" className="login-button">Acceder</button>
          {error && <p style={{ color: 'red' }}>{error}</p>}
          {success && <p style={{ color: 'green' }}>{success}</p>}
        </form>
      </main>
    </div>
  );
}

export default LoginPage;