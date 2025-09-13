import { User, UserCheck, Play, BookOpen, Gamepad2, Users, Calendar, Target } from "lucide-react";
import boys1Image from "@/assets/boys_1_e.jpg";
import boys2Image from "@/assets/boys_2_e.jpg";
import boys3Image from "@/assets/boys_3_e.png";

const Ecosystem = () => {
  const ecosystemElements = [
    {
      icon: User,
      title: "Perfiles Vivos",
      description: "Cada persona cuenta con un perfil dinámico, un muro personal y acceso a su propia isla de energía.",
      color: "bg-teal-400"
    },
    {
      icon: Play,
      title: "Cápsulas de Aprendizaje",
      description: "Micro-experiencias prácticas y creativas para aprender, reflexionar y crecer en comunidad.",
      color: "bg-purple-500"
    },
    {
      icon: BookOpen,
      title: "Rutas de Transformación",
      description: "Itinerarios de aprendizaje diseñados para profundizar en áreas clave de la vida y el propósito.",
      color: "bg-cyan-400"
    },
    {
      icon: UserCheck,
      title: "Soul Buddies (Mentores)",
      description: "Guías y facilitadores que acompañan con cursos, sesiones y proyectos de impacto.",
      color: "bg-orange-500"
    },
    {
      icon: Gamepad2,
      title: "Gamificación con Propósito",
      description: "Misiones, insignias y logros que hacen del crecimiento una experiencia divertida y motivadora.",
      color: "bg-pink-500"
    },
    {
      icon: Users,
      title: "Proyectos Colaborativos",
      description: "Espacios donde las ideas se convierten en acciones concretas que transforman realidades.",
      color: "bg-orange-400"
    },
    {
      icon: Calendar,
      title: "Agenda Sesiones",
      description: "Disponibilidad de mentores, sesiones en vivo y actividades comunitarias para mantenerte en movimiento.",
      color: "bg-teal-500"
    },
    {
      icon: Target,
      title: "Agenda Viva 2030",
      description: "Nuestra hoja de ruta hacia un mundo más consciente, creativo y colaborativo.",
      color: "bg-purple-600"
    }
  ];

  return (
    <section id="ecosystem" className="py-12 sm:py-16 lg:py-20 px-4 relative overflow-hidden">
      {/* Fondo degradado */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-400 via-blue-500 to-teal-400"></div>
      
      {/* Elementos decorativos */}
      <div className="absolute top-16 right-20 w-6 h-6 bg-yellow-400 rounded-full opacity-70"></div>
      <div className="absolute bottom-32 left-16 w-4 h-4 bg-pink-300 rounded-full opacity-60"></div>
      <div className="absolute top-40 left-10 w-8 h-8 bg-cyan-300 rounded-full opacity-50"></div>
      
      <div className="container mx-auto relative z-10">
        {/* Sección superior con título e imágenes */}
        <div className="flex flex-col lg:flex-row items-start justify-between mb-12 sm:mb-16">
          {/* Contenido de texto */}
          <div className="lg:w-1/2 text-left mb-8 lg:mb-0">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6 text-white">
              Nuestro Ecosistema Vivo
            </h2>
            <p className="text-lg sm:text-xl text-yellow-300 mb-4 sm:mb-6 font-medium">
              Tu camino, paso a paso
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-white max-w-lg">
              El ecosistema de Human Souls integra personas, herramientas y experiencias en un mismo lugar. Es un entorno diseñado para que cada miembro pueda descubrirse, aprender, conectar y transformar. Aquí todo está interconectado: perfiles, cápsulas de aprendizaje, rutas, comunidad y proyectos con impacto.
            </p>
          </div>
          
          {/* Imágenes */}
          <div className="lg:w-1/2 flex justify-end">
            <div className="grid grid-cols-2 gap-4 max-w-md">
              <div className="relative">
                <img 
                  src={boys1Image} 
                  alt="Ecosistema 1" 
                  className="w-full h-32 object-cover rounded-lg shadow-lg"
                />
              </div>
              <div className="relative mt-8">
                <img 
                  src={boys2Image} 
                  alt="Ecosistema 2" 
                  className="w-full h-32 object-cover rounded-lg shadow-lg"
                />
              </div>
              <div className="relative col-span-2">
                <img 
                  src={boys3Image} 
                  alt="Ecosistema 3" 
                  className="w-full h-32 object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Grid de elementos del ecosistema */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {ecosystemElements.map((element, index) => (
            <div key={index} className="relative">
              <div className={`${element.color} rounded-2xl p-4 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-center`}>
                <div className="flex items-center justify-center w-10 h-10 bg-white bg-opacity-20 rounded-lg mb-3 mx-auto">
                  <element.icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="font-bold text-sm mb-2 leading-tight">{element.title}</h3>
                <p className="text-white text-opacity-90 text-xs leading-relaxed">{element.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Ecosystem;
