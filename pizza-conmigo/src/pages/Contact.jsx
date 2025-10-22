import { useState } from 'react';
import '../assets/style/contacto.css'; 

function Contact() {
  const [formData, setFormData] = useState({ //formData: guarda los valores de cada campo del formulario.
    nombre: '',                               //setFormData: es la función que actualiza esos valores.
    apellido: '',
    telefono: '',
    email: '',
    comentario: ''
  });

  const handleChange = (e) => {         //Cada vez que el usuario escribe en un campo, esta función se ejecuta.
    const { name, value } = e.target;  //e.target.name identifica qué campo se está modificando.
    setFormData(prev => ({             //e.target.value es el nuevo valor que el usuario escribió.
      ...prev,                         //...prev mantiene los valores anteriores y actualiza solo el campo que cambió.
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();//e.preventDefault() evita que la página se recargue al enviar el formulario.
    console.log('Formulario enviado:', formData);
    // Aquí podrías enviar los datos al backend con fetch o axios
  };

  return (
    <div className="contenedor-principal">
      <div className="contenedor-formulario">
        <h2 id="titulo"><span>Dejános tu Comentario...</span></h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="nombre">Nombre:</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              className="input"
              value={formData.nombre}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="apellido">Apellido:</label>
            <input
              type="text"
              id="apellido"
              name="apellido"
              className="input"
              value={formData.apellido}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="telefono">Teléfono:</label>
            <input
              type="tel"
              id="telefono"
              name="telefono"
              className="input"
              value={formData.telefono}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              name="email"
              className="input"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="comentario">Mensaje:</label>
            <textarea
              id="comentario"
              name="comentario"
              rows="5"
              cols="50"
              className="input"
              value={formData.comentario}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn-enviar">Enviar</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
