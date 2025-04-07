import React, { Component } from 'react';
import logo from '@/assets/asomamecoLogo.png'; // Adjust the path to your logo image

export default class Footer extends Component {
  render() {
    return (
      <footer
        color="primary"
        className="fkex fkex-col items-center justify-center bg-white shadow-md py-4 sticky"
      >
        <div className="container mx-auto flex flex-col items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <img src={logo} alt="BAC Logo" className="h-8 w-auto" />
            <span className="text-s font-bold text-primary">ASOMAMECO</span>
          </div>
          <div className="flex flex-col items-center mt-4">
            <p className="text-sm text-gray-600">
              © 2025 ASOMAMECO. Todos los derechos reservados.
            </p>
            <p className="text-sm text-gray-600">Desarrollado por ASOMAMECO</p>
          </div>
        </div>
      </footer>
    );
  }
}
