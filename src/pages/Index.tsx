import heroBg from "@/assets/hero-bg.jpg";
import { Heart, MapPin, Calendar, Clock } from "lucide-react";

const Index = () => {
  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-foreground/40" />
        <div className="relative z-10 text-center px-6 animate-fade-in-up">
          <p className="font-display text-lg md:text-xl tracking-[0.3em] uppercase text-primary-foreground/80 mb-4">
            We're Getting Married
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light text-primary-foreground mb-6 leading-tight">
            Farah <span className="italic font-light">&</span> Mohanad
          </h1>
          <div className="w-20 h-px bg-primary-foreground/50 mx-auto mb-6" />
          <p className="font-display text-xl md:text-2xl tracking-[0.15em] text-primary-foreground/90">
            March 21, 2026
          </p>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-20 md:py-28 px-6">
        <div className="container mx-auto max-w-3xl text-center animate-fade-in-up">
          <Heart className="w-8 h-8 text-primary mx-auto mb-6" />
          <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">
            Together with their families
          </h2>
          <p className="font-sans text-muted-foreground leading-relaxed text-lg">
            With love and gratitude, we invite you to share in the joy of our wedding day.
          </p>
        </div>
      </section>

      {/* Details & RSVP Boxes */}
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <div className="grid md:grid-cols-2 gap-8">
            <a
              href="/details"
              className="group block rounded-lg overflow-hidden shadow-md aspect-[1/1] relative cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary animate-fade-in-left"
              style={{ backgroundImage: `url(/images/2.jpg)`, backgroundSize: 'cover', backgroundPosition: 'center' }}
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-300" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="font-serif text-3xl md:text-4xl text-white border-b-2 border-white px-6 py-2 bg-black/20 group-hover:bg-black/10 transition-colors duration-300">
                  DETAILS
                </span>
              </span>
            </a>
            <a
              href="/rsvp"
              className="group block rounded-lg overflow-hidden shadow-md aspect-[1/1] relative cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary animate-fade-in-right"
              style={{ backgroundImage: `url(/images/3.jpg)`, backgroundSize: 'cover', backgroundPosition: 'center' }}
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-300" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="font-serif text-3xl md:text-4xl text-white border-b-2 border-white px-6 py-2 bg-black/20 group-hover:bg-black/10 transition-colors duration-300">
                  RSVP
                </span>
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center border-t border-border animate-fade-in">
        <p className="font-display text-xl tracking-[0.15em] text-muted-foreground">
          Farah & Mohanad
        </p>
        <p className="text-sm text-muted-foreground mt-2 font-sans">March 21, 2026</p>
      </footer>
    </main>
  );
};

export default Index;
