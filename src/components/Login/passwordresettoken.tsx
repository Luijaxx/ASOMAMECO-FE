//<div class="col-12 col-sm-10 col-md-7 col-lg-6 col-xl-5 p-reset">
import React, { Component } from 'react';
import { Form } from '@heroui/form';
import { Input } from '@heroui/input';
import { Button } from '@heroui/button';
import UserService from '@/Services/UserService';
import { addToast, Toast } from '@heroui/react';
import { useUser } from '@/context/UserContext.tsx';
import { Link, useNavigate } from 'react-router-dom';
export default function PasswordRecovery() {
  const user = useUser();
  const navigate = useNavigate(); // Assuming you have a navigate function from react-router-dom
  //  user = React.useContext(UserContext);
  const [newPassword, setnewPassword] = React.useState('');
    const [confirmPassword, setconfirmPassword] = React.useState('');
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Prevent default form submission behavior
    
    // Extract form data
    const formData = new FormData(e.currentTarget);
    // const newPassword = formData.get('password') as string;
    
    if(newPassword !== confirmPassword) {
      addToast({
        title: 'Error',
        description: 'Las contraseñas no coinciden.',
        color: 'danger',
      });
        return;
    }
    // Call the login service and handle the response
    const token = window.location.pathname.split('/').pop(); // Extract the token from the URL path
    
    if (!token) {
      addToast({
        title: 'Error',
        description: 'Token no encontrado en el enlace.',
        color: 'danger',
      });
      return;
    }

    UserService.resetPassword(token, newPassword )
      .then((response) => {
        // Handle successful password reset
        addToast({
          title: 'Success',
          description: 'Contraseña cambiada exitosamente!',
          color: 'success',
        });

        console.log('Password reset successful:', response);
        if (user && typeof user.login === 'function') {
          user.login(response.data);
        }
        navigate('/'); // Redirect to the home page or dashboard
      })
      .catch((error) => {
        // Handle password reset failure
        addToast({
          title: 'Error',
          description:
            error.response?.data?.error || 'Error en el servidor.',
          color: 'danger',
        });

        console.error('Password reset failed:', error);
      });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-fit w-full p-6 sm:p-6 md:p-10 lg:p-32 relative">
    <div className="bg-white shadow-md rounded-xl p-6 sm:p-8 md:p-10 w-full max-w-lg relative">
      <div 
        className="absolute top-4 left-4 flex items-center gap-2 cursor-pointer text-blue-500 hover:underline"
        onClick={() => navigate(-1)}
      >
        <span>&larr;</span>
        <span>Atrás</span>
      </div>
      <h1 className="text-xl sm:text-2xl font-bold text-center mb-4">
        Recuperar Contraseña
      </h1>
      <p className="text-center text-gray-600 mb-6">
        Cambia tu contraseña.
      </p>

    <Form
      onReset={() => {}}
      onSubmit={(e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const password = formData.get('Nueva contraseña') as string;
        const confirmPassword = formData.get('Confirmar contraseña') as string;

        if (password !== confirmPassword) {
        addToast({
          title: 'Error',
          description: 'Las contraseñas no coinciden.',
          color: 'danger',
        });
        return;
        }

        onSubmit(e); // Call the original onSubmit function
      }}
      className="w-full flex flex-col gap-4"
      id="login-form"
    >
      <Input
        isRequired
        errorMessage="Ingresa una contraseña válida"
        label="Nueva contraseña"
        labelPlacement="outside"
        name="newPassword"
        placeholder="Ingresa tu nueva contraseña"
        type="password"
        onChange={(e) => setnewPassword(e.target.value)}
      />
      <Input
        isRequired
        errorMessage="Ingresa una contraseña válida"
        label="Confirmar contraseña"
        labelPlacement="outside"
        name="password"
        placeholder="Ingresa nuevamente tu nueva contraseña"
        type="password"
        onChange={(e) => setconfirmPassword(e.target.value)}
      />

      <div className="flex gap-2 mt-4">
        <Button color="primary" type="submit">
        Recuperar
        </Button>
        <Button type="reset" variant="flat">
        Resetear
        </Button>
      </div>
    </Form>

      <div className="text-center mt-6 border-t pt-4">
        <a
        href="/signup"
        className="flex items-center justify-center gap-2 text-blue-500 hover:underline"
        >
        Crear usuario por primera vez
        </a>
      </div>
    </div>
    </div>
  );
}
