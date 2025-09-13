import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { StarParticles } from "@/components/ui/star-particles";

const CTA = () => {
  return (
    <section className="py-12 sm:py-16 lg:py-20 px-4 relative overflow-hidden">
      {/* Fondo degradado azul-púrpura */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-600 to-teal-500"></div>
      
      {/* Elementos decorativos flotantes */}
      <div className="absolute top-20 left-10 w-6 h-6 bg-yellow-400 rounded-full opacity-70 animate-pulse"></div>
      <div className="absolute top-40 right-20 w-4 h-4 bg-pink-400 rounded-full opacity-60 animate-bounce"></div>
      <div className="absolute bottom-32 left-20 w-8 h-8 bg-cyan-300 rounded-full opacity-50"></div>
      <div className="absolute bottom-20 right-10 w-5 h-5 bg-purple-400 rounded-full opacity-80"></div>
      
      <div className="container mx-auto text-center relative z-10">
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-white">
            ¿Listo para transformar tu vida?
          </h2>
          <p className="text-lg sm:text-xl text-yellow-300 mb-8 max-w-2xl mx-auto font-medium">
            Únete a nuestra comunidad y comienza tu viaje de crecimiento personal hoy mismo.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-yellow-300 text-blue-900 text-lg px-8 py-3 rounded-lg font-bold hover:bg-yellow-400 transition-colors flex items-center justify-center gap-2">
              Comenzar Ahora
              <ArrowRight className="h-5 w-5" />
            </button>
            <button className="bg-white bg-opacity-20 text-white text-lg px-8 py-3 rounded-lg font-medium hover:bg-opacity-30 transition-colors border border-white border-opacity-30">
              Explorar Contenido
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
