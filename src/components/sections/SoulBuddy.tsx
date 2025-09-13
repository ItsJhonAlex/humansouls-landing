import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Globe, BookOpen, Network, Trophy, Heart, Send } from "lucide-react";
import { StarParticles } from "@/components/ui/star-particles";

const SoulBuddy = () => {
  const benefits = [
    {
      icon: Globe,
      text: "Visibilidad global dentro de la red"
    },
    {
      icon: BookOpen,
      text: "Oportunidad de ofrecer cursos, cápsulas y mentorías"
    },
    {
      icon: Network,
      text: "Formar parte de un ecosistema innovador con propósito"
    },
    {
      icon: Trophy,
      text: "Reconocimiento simbólico y puntos de crecimiento"
    },
    {
      icon: Heart,
      text: "Acompañamiento del equipo central para crear experiencias memorables"
    }
  ];

  return (
    <section id="soul-buddy" className="py-12 sm:py-16 lg:py-20 px-4 relative overflow-hidden">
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
            ¿Quieres ser parte del equipo de Soul Buddies?
          </h2>
          <p className="text-lg sm:text-xl text-yellow-300 mb-6 px-4 font-medium">
            Comparte tu talento y acompaña a otros en su camino de transformación.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-4 sm:p-6 lg:p-8 shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="mb-8">
                <p className="text-lg leading-relaxed mb-6 text-white">
                  En Human Souls creemos que el conocimiento se multiplica cuando se comparte.
                </p>
                <p className="text-lg leading-relaxed mb-6 text-white">
                  Ser Soul Buddy no es solo dar un curso: es <strong className="text-yellow-300">jugar, crear, acompañar y transformar</strong> junto a una comunidad que vibra contigo.
                </p>
                <p className="text-lg leading-relaxed mb-6 text-white">
                  Aquí vas a <strong className="text-yellow-300">conectar con personas de todo el mundo</strong>, a compartir tu esencia y a convertir tus talentos en experiencias que inspiran.
                </p>
                <p className="text-lg leading-relaxed mb-8 text-white">
                  Tu voz, tus ideas y tu forma única de enseñar pueden abrir caminos y despertar sonrisas. 💡🌍
                </p>
                <p className="text-lg font-semibold text-center text-yellow-300">
                  Juntos, hacemos que aprender sea una aventura divertida, humana y transformadora.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 mb-8">
                <div>
                  <h3 className="font-bold text-xl mb-4 text-white">Beneficios de ser Soul Buddy</h3>
                  <ul className="space-y-3">
                    {benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <benefit.icon className="h-5 w-5 text-yellow-300 mt-0.5" />
                        <span className="text-sm text-white">{benefit.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  <h3 className="font-bold text-xl mb-4 text-white">Formulario de Postulación</h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="nombre">Nombre</Label>
                        <Input id="nombre" placeholder="Tu nombre" />
                      </div>
                      <div>
                        <Label htmlFor="apellido">Apellido</Label>
                        <Input id="apellido" placeholder="Tu apellido" />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="email">Email de contacto</Label>
                      <Input id="email" type="email" placeholder="tu@email.com" />
                    </div>
                    <div>
                      <Label htmlFor="ubicacion">País / Ciudad</Label>
                      <Input id="ubicacion" placeholder="Tu ubicación" />
                    </div>
                    <div>
                      <Label htmlFor="especialidad">Especialidad</Label>
                      <Input id="especialidad" placeholder="Tu área de experiencia" />
                    </div>
                    <div>
                      <Label htmlFor="propuesta">Propuesta de valor</Label>
                      <Textarea 
                        id="propuesta" 
                        placeholder="¿Qué quieres aportar a Human Souls?"
                        rows={4}
                      />
                    </div>
                    <Button className="w-full" size="lg">
                      <Send className="mr-2 h-5 w-5" />
                      Enviar mi postulación
                    </Button>
                  </div>
                </div>
              </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SoulBuddy;
