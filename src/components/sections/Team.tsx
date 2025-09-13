const Team = () => {
  return (
    <section id="team" className="py-12 sm:py-16 lg:py-20 px-4 relative overflow-hidden">
      {/* Fondo con gradiente azul-verde */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-blue-600 to-teal-500"></div>
      
      {/* Elementos decorativos flotantes */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-yellow-400 rounded-full opacity-80 animate-pulse"></div>
      <div className="absolute top-40 right-20 w-6 h-6 bg-pink-400 rounded-full opacity-60 animate-bounce"></div>
      <div className="absolute bottom-32 left-20 w-5 h-5 bg-green-400 rounded-full opacity-70"></div>
      <div className="absolute bottom-20 right-10 w-3 h-3 bg-purple-400 rounded-full opacity-80"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 px-4 text-white">
            El equipo detrás de Human Souls
          </h2>
          <p className="text-lg sm:text-xl mb-4 sm:mb-6 px-4 text-yellow-300 font-semibold">
            Una visión compartida que une talento, propósito y acción.
          </p>
          <p className="text-base sm:text-lg max-w-4xl mx-auto leading-relaxed px-4 text-white/90">
            El ecosistema de Human Souls integra personas, herramientas y experiencias en un mismo lugar. Es un entorno diseñado para que cada miembro pueda descubrirse, aprender, conectar y transformar. Aquí todo está interconectado: perfiles, cápsulas de aprendizaje, rutas, comunidad y proyectos con impacto.
          </p>
        </div>

        {/* Grid de imágenes del equipo */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {/* Placeholders para otras imágenes */}
          <div className="lg:col-span-1">
            <div className="relative group">
              <div className="w-full h-80 bg-black rounded-3xl overflow-hidden shadow-2xl transform transition-all duration-300 group-hover:scale-105">
                <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <span className="text-white/50 text-sm">Próximamente</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Placeholders para otras imágenes */}
          <div className="lg:col-span-1">
            <div className="relative group">
              <div className="w-full h-80 bg-black rounded-3xl overflow-hidden shadow-2xl transform transition-all duration-300 group-hover:scale-105">
                <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <span className="text-white/50 text-sm">Próximamente</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-1">
            <div className="relative group">
              <div className="w-full h-80 bg-black rounded-3xl overflow-hidden shadow-2xl transform transition-all duration-300 group-hover:scale-105">
                <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <span className="text-white/50 text-sm">Próximamente</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-1">
            <div className="relative group">
              <div className="w-full h-80 bg-black rounded-3xl overflow-hidden shadow-2xl transform transition-all duration-300 group-hover:scale-105">
                <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                  <span className="text-white/50 text-sm">Próximamente</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
