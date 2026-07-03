import { motion } from "framer-motion";

const photos = [
  { src: "/gallery/crafts.jpg", alt: "Творческое занятие с детьми" },
  { src: "/gallery/birthday.jpg", alt: "День рождения в детском доме" },
  { src: "/gallery/reading.jpg", alt: "Чтение книг с волонтером" },
  { src: "/gallery/outdoor.jpg", alt: "Прогулка и игры на улице" },
  { src: "/gallery/newyear.jpg", alt: "Новогодний праздник для детей" },
  { src: "/gallery/mentor.jpg", alt: "Наставник помогает с уроками" },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="text-primary font-medium tracking-wider uppercase text-sm mb-4 block">
            Фотогалерея
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold mb-4">
            Моменты, которые <span className="text-secondary italic">говорят сами за себя</span>
          </h2>
          <p className="text-foreground/70 text-lg">
            Кадры с наших мероприятий — праздников, встреч и обычных теплых дней.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden shadow-sm"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <span className="text-white text-sm font-medium">{photo.alt}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
