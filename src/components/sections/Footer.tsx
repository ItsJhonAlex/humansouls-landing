import { Button } from "@/components/ui/button";
import { StarParticles } from "@/components/ui/star-particles";

const Footer = () => {
  const navigationLinks = [
    { name: "Comunidad", href: "#" },
    { name: "Cápsulas", href: "#" },
    { name: "Soul Buddies", href: "#" },
    { name: "Ecosistema", href: "#" }
  ];

  const socialLinks = [
    { name: "Instagram", href: "#" },
    { name: "YouTube", href: "#" },
    { name: "LinkedIn", href: "#" },
    { name: "TikTok", href: "#" }
  ];

  return (
    <footer id="footer" className="py-12 sm:py-16 px-4 relative overflow-hidden">
      {/* Fondo degradado azul-púrpura */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500 via-purple-600 to-teal-500"></div>
      
      {/* Elementos decorativos flotantes */}
      <div className="absolute top-20 left-10 w-6 h-6 bg-yellow-400 rounded-full opacity-70 animate-pulse"></div>
      <div className="absolute top-40 right-20 w-4 h-4 bg-pink-400 rounded-full opacity-60 animate-bounce"></div>
      <div className="absolute bottom-32 left-20 w-8 h-8 bg-cyan-300 rounded-full opacity-50"></div>
      <div className="absolute bottom-20 right-10 w-5 h-5 bg-purple-400 rounded-full opacity-80"></div>
      
      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4 text-white">Human Souls</h3>
            <p className="text-sm text-white opacity-80 mb-4">
              Juntos somos la magia que transforma el mundo ✨
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-white">Navegación</h4>
            <ul className="space-y-2 text-sm text-white opacity-80">
              {navigationLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="hover:opacity-100 transition-opacity">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-white">Conéctate</h4>
            <ul className="space-y-2 text-sm text-white opacity-80">
              {socialLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="hover:opacity-100 transition-opacity">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-white">Newsletter</h4>
            <p className="text-sm text-white opacity-80 mb-4">
              Mantente al día con nuestras novedades
            </p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Tu email" 
                className="flex-1 px-3 py-2 text-sm bg-white bg-opacity-20 text-white placeholder-white placeholder-opacity-60 rounded border-0 focus:outline-none focus:ring-2 focus:ring-yellow-300"
              />
              <button className="bg-yellow-300 text-blue-900 px-4 py-2 rounded font-medium hover:bg-yellow-400 transition-colors text-sm">
                Suscribirse
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white border-opacity-20 pt-6 sm:pt-8 text-center">
          <p className="text-sm text-white opacity-60">
            © 2024 Human Souls. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
