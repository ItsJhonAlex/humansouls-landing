import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, BookOpen, Lightbulb, Users, Sparkles } from "lucide-react";
import { StarParticles } from "@/components/ui/star-particles";
import girlImage from "@/assets/girl_.lr.png";

const LearningRoutes = () => {
  return (
    <section id="learning-routes" className="pt-0 pb-12 sm:pb-16 lg:pb-20 px-4 relative overflow-hidden">
      {/* Fondo degradado azul-púrpura */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-600 to-teal-500"></div>
      
      {/* Elementos decorativos flotantes */}
      <div className="absolute top-20 left-10 w-6 h-6 bg-yellow-400 rounded-full opacity-70 animate-pulse"></div>
      <div className="absolute top-40 right-20 w-4 h-4 bg-pink-400 rounded-full opacity-60 animate-bounce"></div>
      <div className="absolute bottom-32 left-20 w-8 h-8 bg-cyan-300 rounded-full opacity-50"></div>
      <div className="absolute bottom-20 right-10 w-5 h-5 bg-purple-400 rounded-full opacity-80"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 px-4 text-white">
            Rutas de Aprendizaje
          </h2>
          <p className="text-lg sm:text-xl text-yellow-300 mb-4 px-4 font-medium">
            Caminos estructurados de crecimiento personal y profesional diseñados para tu transformación.
          </p>
        </div>

        {/* Sección de imagen central con elementos decorativos */}
        <div className="relative flex justify-center items-center mb-16 min-h-[400px]">
          {/* Imagen principal */}
          <div className="relative z-10">
            <img 
              src={girlImage} 
              alt="Rutas de Aprendizaje" 
              className="w-80 h-auto object-contain"
            />
          </div>
          
          {/* Elementos decorativos flotantes */}
           <div className="absolute top-8 right-1/4 transform translate-x-1/2 z-20">
             <div className="bg-gradient-to-r from-pink-500 to-purple-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg hover:scale-105 transition-transform cursor-pointer">
               Creatividad Aplicada
             </div>
           </div>
           
           <div className="absolute bottom-8 right-1/3 transform translate-x-1/2 z-20">
             <div className="bg-gradient-to-r from-teal-400 to-green-400 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg hover:scale-105 transition-transform cursor-pointer">
               Conexión y Liderazgo
             </div>
           </div>
           
           <div className="absolute bottom-20 left-1/3 transform -translate-x-1/2 z-20">
             <div className="bg-gradient-to-r from-blue-400 to-cyan-400 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg hover:scale-105 transition-transform cursor-pointer">
               Bienestar Integral
             </div>
           </div>
           
           <div className="absolute top-16 left-1/4 transform -translate-x-1/2 z-20">
             <div className="bg-gradient-to-r from-orange-500 to-yellow-500 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg hover:scale-105 transition-transform cursor-pointer">
               Descubrimiento
             </div>
           </div>
          
          {/* Elementos decorativos adicionales */}
          <div className="absolute top-32 left-16">
            <div className="w-3 h-3 bg-orange-400 rounded-full"></div>
          </div>
          
          <div className="absolute top-24 right-20">
            <div className="w-4 h-4 bg-blue-400 rounded-full"></div>
          </div>
          
          <div className="absolute bottom-32 left-20">
            <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
          </div>
          
          <div className="absolute bottom-40 right-16">
            <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
          </div>
        </div>

        <div className="text-center mb-12">
          <p className="text-base sm:text-lg max-w-3xl mx-auto px-4">
            Avanza desde lo básico hasta el nivel experto con itinerarios claros y motivadores. 
            Recorridos temáticos que combinan cursos, cápsulas y prácticas.
          </p>
        </div>
      </div>
    </section>
  );
};

export default LearningRoutes;
