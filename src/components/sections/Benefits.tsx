import { Users, BookOpen, Target, Globe, Sparkles, Heart } from "lucide-react";
import boysImage from "@/assets/boys_b.png";

const Benefits = () => {
  const benefits = [
    {
      icon: Users,
      title: "Conexiones Reales y Significativas",
      description: "Únete a personas auténticas que comparten tus valores y objetivos",
      color: "bg-orange-500"
    },
    {
      icon: BookOpen,
      title: "Aprendizaje Continuo",
      description: "Accede a cápsulas creativas, rutas de aprendizaje y experiencias que potencian tus talentos",
      color: "bg-cyan-400"
    },
    {
      icon: Target,
      title: "Acción con Propósito",
      description: "Convierte tus ideas en proyectos reales con impacto positivo",
      color: "bg-purple-500"
    },
    {
      icon: Globe,
      title: "Oportunidades Globales",
      description: "Colabora con miembros y mentores de diferentes países",
      color: "bg-green-400"
    },
    {
      icon: Sparkles,
      title: "Inspiración Constante",
      description: "Participa en actividades que nutren tu creatividad y motivación",
      color: "bg-pink-500"
    },
    {
      icon: Heart,
      title: "Comunidad Viva y Apoyo Mutuo",
      description: "Crece acompañado de personas que te impulsan a dar tu mejor versión",
      color: "bg-orange-400"
    }
  ];

  return (
    <section id="benefits" className="py-12 sm:py-16 lg:py-20 px-4 relative overflow-hidden">
      {/* Fondo degradado azul */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-blue-600 to-purple-700"></div>
      
      {/* Elementos decorativos flotantes */}
      <div className="absolute top-20 left-10 w-8 h-8 bg-cyan-300 rounded-full opacity-60"></div>
      <div className="absolute top-40 right-20 w-6 h-6 bg-purple-300 rounded-full opacity-50"></div>
      <div className="absolute bottom-40 left-20 w-10 h-10 bg-pink-300 rounded-full opacity-40"></div>
      <div className="absolute bottom-60 right-10 w-4 h-4 bg-yellow-300 rounded-full opacity-70"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 px-4 text-white">
            Beneficios de Unirte a Human Souls
          </h2>
          <p className="text-lg sm:text-xl text-yellow-300 px-4 font-medium">
            Conecta, crece y transforma tu mundo junto a personas que comparten tu visión
          </p>
        </div>

        {/* Grid de beneficios */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-12 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => (
            <div key={index} className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 h-full flex flex-col shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white bg-opacity-20 rounded-lg">
                  <benefit.icon className="h-6 w-6 text-yellow-300" />
                </div>
                <h3 className="font-bold text-lg text-white">{benefit.title}</h3>
              </div>
              <p className="text-white opacity-90 flex-grow">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Imagen de los chicos */}
        <div className="flex justify-center mt-8">
          <div className="relative">
            <img 
              src={boysImage} 
              alt="Human Souls Community" 
              className="w-full max-w-2xl h-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
