import { Card, CardContent } from "@/components/ui/card";
import { Handshake, Flame, Rocket, Palette, Globe } from "lucide-react";
import { StarParticles } from "@/components/ui/star-particles";

const Values = () => {
  const values = [
    {
      icon: Handshake,
      title: "Conexión Humana",
      description: "Donde cada encuentro es auténtico y significativo.",
      color: "bg-teal-500"
    },
    {
      icon: Flame,
      title: "Propósito Vivo",
      description: "Todo lo que hacemos nace de un 'para qué' más grande.",
      color: "bg-orange-500"
    },
    {
      icon: Rocket,

      title: "Acción Real",
      description: "Convertimos la inspiración en proyectos con impacto concreto.",
      color: "bg-purple-500"
    },
    {
      icon: Palette,
      title: "Creatividad Colaborativa",
      description: "El poder de imaginar y co-crear juntos.",
      color: "bg-pink-500"
    },
    {
      icon: Globe,
      title: "Transformación Colectiva",
      description: "Porque crecer en comunidad multiplica los resultados.",
      color: "bg-cyan-400"
    }
  ];

  return (
    <section id="values" className="py-12 sm:py-16 lg:py-20 px-4 relative overflow-hidden">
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
            Nuestros Valores
          </h2>
          <p className="text-lg sm:text-xl text-yellow-300 px-4 font-medium">
            Human Souls se sostiene sobre pilares que inspiran y guían cada experiencia.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6">
          {values.map((value, index) => (
            <div key={index} className="relative">
              <div className={`${value.color} rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-center`}>
                <div className="flex items-center justify-center w-12 h-12 bg-white bg-opacity-20 rounded-lg mb-4 mx-auto">
                  <value.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-3">{value.title}</h3>
                <p className="text-white text-opacity-90 text-sm leading-relaxed">{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;
