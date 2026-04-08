import heroImg from "@/assets/gym-instagram.jpg";
import spaceImg from "@/assets/gym-space.jpg";
import igImg from "@/assets/gym-comunnity.jpg";

const galleryItems = [
  {
    src: spaceImg,
    title: "Espacio equipado",
    description: "Un ambiente moderno con todo el equipamiento que necesitás.",
  },
  {
    src: igImg,
    title: "Comunidad activa",
    description: "Gente que entrena junta y se motiva todos los días.",
  },
  {
    src: heroImg,
    title: "Inspiración real",
    description: "Historias y resultados que se comparten en nuestra comunidad.",
  },
];

const GallerySection = () => {
  return (
    <section className="py-24 px-4 bg-card border-y border-border" id="galeria">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-6xl font-bold">
            Fotos del <span className="text-primary">Espacio</span> y la Comunidad
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-4">
            Conocé el lugar y la energía de Magno Gym antes de anotarte.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <div key={item.title} className="overflow-hidden rounded-xl border border-border bg-background shadow-sm">
              <img src={item.src} alt={item.title} className="w-full h-72 object-cover" loading="lazy" />
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
