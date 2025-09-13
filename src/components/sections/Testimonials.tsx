import { Card, CardContent } from "@/components/ui/card";
import { Quote } from "lucide-react";
import { StarParticles } from "@/components/ui/star-particles";

const Testimonials = () => {
  const testimonials = [
    {
      emoji: "✨",
      name: "María G.",
      location: "Argentina",
      testimonial: "Entrar a Human Souls me hizo sentir parte de algo más grande. Aquí encontré personas con las que puedo crecer y crear proyectos reales."
    },
    {
      emoji: "🌍",
      name: "Andrés P.",
      location: "Colombia",
      testimonial: "Lo que más me sorprendió es la combinación entre aprendizaje práctico y conexión humana. No es solo teoría, es vivirlo."
    },
    {
      emoji: "💡",
      name: "Laura M.",
      location: "España",
      testimonial: "Las cápsulas son increíbles: en pocos minutos aprendo algo nuevo y lo aplico en mi vida. ¡Es práctico y motivador!"
    },
    {
      emoji: "🤝",
      name: "Carlos R.",
      location: "México",
      testimonial: "Human Souls me devolvió la motivación para compartir mis talentos. Aquí siento que mi aporte cuenta y suma al mundo."
    }
  ];

  return (
    <section id="testimonials" className="py-12 sm:py-16 lg:py-20 px-4 relative overflow-hidden">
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
            Historias que inspiran
          </h2>
          <p className="text-lg sm:text-xl text-yellow-300 px-4 font-medium">
            Lo que sienten quienes ya son parte de Human Souls.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="relative">
              <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <Quote className="h-8 w-8 text-yellow-300 mb-4" />
                <p className="text-lg italic mb-6 leading-relaxed text-white">"{testimonial.testimonial}"</p>
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{testimonial.emoji}</div>
                  <div>
                    <p className="font-semibold text-white">{testimonial.name}</p>
                    <p className="text-sm text-white text-opacity-70">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
