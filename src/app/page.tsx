import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <Image
          src="/images/hero.jpg"
          alt="Sufi Sound"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(217,_160,_60,_0.1)_0%,_transparent_70%)]" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <p className="text-amber-400/80 uppercase tracking-[0.3em] text-sm mb-6">
            Where the soul meets sound
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight mb-8">
            Sufi<span className="text-amber-400">Sound</span>
          </h1>
          <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed">
            Immerse yourself in the timeless melodies of Sufi music. A sacred
            journey through qawwali, dhikr, and spiritual rhythms that have
            echoed through centuries.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://www.youtube.com/@qalandarsoundsbeats"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-amber-400 hover:bg-amber-500 text-black font-semibold px-8 py-3 rounded-full transition-colors text-sm uppercase tracking-widest"
            >
              Explore Music
            </a>
            {/* <a
              href="#about"
              className="border border-white/20 hover:border-amber-400/50 text-white/80 hover:text-amber-400 px-8 py-3 rounded-full transition-colors text-sm uppercase tracking-widest"
            >
              Learn More
            </a> */}
          </div>
        </div>

        {/* Decorative bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent" />
      </section>

      {/* Featured Section */}
      <section id="featured" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-amber-400/80 uppercase tracking-[0.3em] text-xs mb-3">
              Discover
            </p>
            <h2 className="text-3xl md:text-5xl font-bold text-white">
              Featured Collections
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 - Kalam */}
            <a href="https://www.youtube.com/watch?v=VQsbxDF6y5k&list=PL5PGqTwwvv04ol-ROffjrRxQnILhtVVam" target="_blank" rel="noopener noreferrer" className="group relative rounded-2xl overflow-hidden border border-white/10 hover:border-amber-400/30 transition-all duration-300 min-h-[350px]">
              <Image
                src="/images/qawali.jpg"
                alt="Qawwali"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
              <div className="relative z-10 flex flex-col justify-end h-full p-8">
                <h3 className="text-xl font-semibold text-white mb-3">Kalam</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  The devotional music of the Sufis, a powerful form of worship
                  that invokes a state of spiritual ecstasy through rhythm and
                  poetry.
                </p>
              </div>
            </a>

            {/* Card 2 - Dhikr */}
            <a href="https://www.youtube.com/watch?v=b0qP4UcwtCs&list=PL5PGqTwwvv0703_v4dYSnIXvUGg25AQpP" target="_blank" rel="noopener noreferrer" className="group relative rounded-2xl overflow-hidden border border-white/10 hover:border-amber-400/30 transition-all duration-300 min-h-[350px]">
              <Image
                src="/images/tasbih.webp"
                alt="Dhikr"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
              <div className="relative z-10 flex flex-col justify-end h-full p-8">
                <h3 className="text-xl font-semibold text-white mb-3">Dhikr</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  The remembrance of the Divine through repetitive chanting and
                  meditative melodies, bringing the listener closer to inner peace.
                </p>
              </div>
            </a>

            {/* Card 3 - Sama */}
            <a href="https://www.youtube.com/watch?v=47mXRnHKMqM&list=PL5PGqTwwvv07XxJxaVhOaDUWDZiiimxnJ&pp=0gcJCbUEOCosWNin" target="_blank" rel="noopener noreferrer" className="group relative rounded-2xl overflow-hidden border border-white/10 hover:border-amber-400/30 transition-all duration-300 min-h-[350px]">
              <Image
                src="/images/sama.jpg"
                alt="Sama"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
              <div className="relative z-10 flex flex-col justify-end h-full p-8">
                <h3 className="text-xl font-semibold text-white mb-3">Sama</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  The mystical listening ceremony of the Whirling Dervishes, where
                  music and dance become a path to spiritual enlightenment.
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-amber-400/80 uppercase tracking-[0.3em] text-xs mb-3">
            Our Mission
          </p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">
            Preserving Sacred Traditions
          </h2>
          <p className="text-white/50 text-lg leading-relaxed max-w-3xl mx-auto mb-8">
            SufiSound is dedicated to preserving and sharing the rich musical
            heritage of Sufi traditions from around the world. From the qawwalis
            of South Asia to the whirling ceremonies of Turkey, we bring together
            the diverse sounds that unite seekers on the spiritual path.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-16">
            <div>
              <p className="text-4xl font-bold text-amber-400">500+</p>
              <p className="text-white/40 text-sm mt-2">Sacred Tracks</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-amber-400">50+</p>
              <p className="text-white/40 text-sm mt-2">Sufi Artists</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-amber-400">12+</p>
              <p className="text-white/40 text-sm mt-2">Countries</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 px-6">
        <Image
          src="/images/sufi.jpg"
          alt="Sufi"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Begin Your Spiritual Journey
          </h2>
          <p className="text-white/50 text-lg mb-10 max-w-2xl mx-auto">
            Join thousands of seekers who have found solace and inspiration
            through the divine melodies of Sufi music.
          </p>
          <a
            href="https://www.youtube.com/@qalandarsoundsbeats"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-amber-400 hover:bg-amber-500 text-black font-semibold px-10 py-4 rounded-full transition-colors text-sm uppercase tracking-widest"
          >
            Start Listening
          </a>
        </div>
      </section>

      {/* Bottom Image Section - kept for spacing before footer */}
      {/* <section className="relative w-full h-[400px] md:h-[500px]">
        <Image
          src="/images/sufi2.jpg"
          alt="Sufi"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a]" />
      </section> */}
    </>
  );
}
