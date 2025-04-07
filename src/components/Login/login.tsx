//<div class="col-12 col-sm-10 col-md-7 col-lg-6 col-xl-5 p-reset">
import React, { Component } from 'react';
import { Form } from '@heroui/form';
import { Input } from '@heroui/input';
import { Button } from '@heroui/button';
import UserService from '@/Services/UserService';
import { addToast, Toast } from '@heroui/react';
import { useUser } from '@/context/UserContext.tsx';
import { Link, useNavigate } from 'react-router-dom';
export default function Login() {
  const user = useUser();
  const navigate = useNavigate(); // Assuming you have a navigate function from react-router-dom
  //  user = React.useContext(UserContext);
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Prevent default form submission behavior

    // Extract form data
    const formData = new FormData(e.currentTarget);
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    // Call the login service and handle the response
    UserService.login({ email, password })
      .then((response) => {
        // Handle successful login
        addToast({
          title: 'Success',
          description: 'Login Successful!',
          color: 'success',
        });

        console.log('Login successful:', response);
        // Store user data in context
        if (user && typeof user.login === 'function') {
          user.login(response.data);
        }
        navigate('/'); // Redirect to the home page or dashboard after login
        // Redirect or perform other actions after login
        // For example, redirect to the dashboard or home page
      })
      .catch((error) => {
        // Handle login failure
        addToast({
          title: 'Error',
          description:
            error.response?.data?.message ||
            'Login failed. Check your credentials.',
          color: 'danger',
        });

        console.error('Login failed:', error);
      });
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-fit w-full p-6 sm:p-6 md:p-10 lg:p-32 relative">
      <div className="bg-white shadow-md rounded-xl p-6 sm:p-8 md:p-10 w-full max-w-lg">
        <h1 className="text-xl sm:text-2xl font-bold text-center mb-4">
          ¡Bienvenido/a!
        </h1>

        <Form
          onReset={() => {}}
          onSubmit={onSubmit}
          className="w-full flex flex-col gap-4"
          id="login-form"
        >
          <Input
            isRequired
            errorMessage="Ingresa un email válido"
            label="Email"
            labelPlacement="outside"
            name="email"
            placeholder="Enter your email"
            type="email"
          />

          <Input
            isRequired
            errorMessage="Ingresa una contraseña válida"
            label="Password"
            labelPlacement="outside"
            name="password"
            placeholder="Ingresa tu contreseña"
            type="password"
          />
          <div className="flex gap-2 mt-4">
            <Button color="primary" type="submit">
              Ingresar
            </Button>
            <Button type="reset" variant="flat">
              Resetear
            </Button>
          </div>
        </Form>

        <div className="text-center mt-4">
          <Link to={'/passwordreset'} className="text-blue-500 hover:underline">
            Olvidaste tu contraseña?
          </Link>
        </div>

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
