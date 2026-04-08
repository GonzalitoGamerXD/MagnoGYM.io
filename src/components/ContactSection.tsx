import { MapPin, Mail } from "lucide-react";

const ContactSection = () => {
  return (
    <section className="py-24 px-4" id="contacto">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-4">
          <span className="text-primary">Contacto</span>
        </h2>
        <p className="text-muted-foreground text-center mb-16 max-w-2xl mx-auto">
          Escribinos directamente por Instagram. Estamos listos para responderte.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <MapPin className="text-primary mt-1 shrink-0" size={24} />
              <div>
                <h3 className="font-heading text-xl font-bold mb-1">Dirección</h3>
                <p className="text-muted-foreground">Gschwind 1335, Rosario, Santa Fe</p>
                <a
                  href="https://www.google.com/maps/place/MAGNO+GYM/@-32.9443085,-60.7274928,17z/data=!4m15!1m8!3m7!1s0x95b652d35ec3efe3:0x8bf03886bc2ac776!2sGschwind+1335,+S2000+Rosario,+Santa+Fe!3b1!8m2!3d-32.9443085!4d-60.7274928!16s%2Fg%2F11s9jyhrpy!3m5!1s0x95b653003d35b131:0x4ec1c7c7af4fc171!8m2!3d-32.9443085!4d-60.7274928!16s%2Fg%2F11z5mm6q0p?entry=ttu&g_ep=EgoyMDI2MDQwNS4wIKXMDSoASAFQAw%3D%3D"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary text-sm hover:underline"
                >
                  Ver en Google Maps →
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="text-primary mt-1 shrink-0" size={24} />
              <div>
                <h3 className="font-heading text-xl font-bold mb-1">Instagram</h3>
                <a
                  href="https://www.instagram.com/magnogymrosario"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  @magnogymrosario
                </a>
              </div>
            </div>

            <div className="mt-8 rounded-lg overflow-hidden border border-border h-64">
              <iframe
                title="Ubicación Magno Gym"
                src="https://www.google.com/maps?q=Gschwind+1335+Rosario&output=embed"
                className="w-full h-full"
                loading="lazy"
              />
            </div>
          </div>

          <div className="space-y-6 flex flex-col justify-center">
            <p className="text-muted-foreground">
              Ya no hay formulario en el sitio. Para contactarnos, envíanos un mensaje directo por Instagram.
            </p>
            <a
              href="https://www.instagram.com/magnogymrosario"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-primary text-primary-foreground px-8 py-4 font-heading text-lg uppercase tracking-wider hover:brightness-110 transition-all rounded-sm w-full"
            >
              Ir a Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
