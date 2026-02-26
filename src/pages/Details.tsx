import heroBg from "@/assets/hero-bg.jpg";
import detailsBg from "@/assets/venue-3.jpg";
import { MapPin, ExternalLink, Calendar, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Details = () => {
  return (
    <main className="pt-16">
      {/* Header */}
      <section 
        className="relative py-20 md:py-28 px-6 text-center animate-fade-in-down"
        style={{ 
          backgroundImage: `url(${detailsBg})`, 
          backgroundSize: "cover", 
          backgroundPosition: "center" 
        }}
      >
        <div className="absolute inset-0 bg-white/85 backdrop-blur-sm" />
        <div className="relative z-10">
          <p className="font-display text-lg tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Everything You Need to Know
          </p>
          <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-4">
            Wedding Details
          </h1>
          <div className="w-20 h-px bg-primary mx-auto" />
        </div>
      </section>

      {/* Info Cards */}
      <section className="py-16 px-6 bg-secondary/50">
        <div className="container mx-auto max-w-5xl">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Ceremony Card */}
            <div className="bg-card rounded-lg p-8 text-center shadow-sm border border-border hover:shadow-md transition-shadow animate-fade-in-up" style={{animationDelay: '0.1s'}}>
              <Calendar className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="font-serif text-xl text-foreground mb-2">The Date</h3>
              <p className="text-muted-foreground font-sans">Saturday, March 21st</p>
              <p className="text-muted-foreground font-sans">2026</p>
            </div>

            {/* Time Card */}
            <div className="bg-card rounded-lg p-8 text-center shadow-sm border border-border hover:shadow-md transition-shadow animate-fade-in-up" style={{animationDelay: '0.3s'}}>
              <Clock className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="font-serif text-xl text-foreground mb-2">The Time</h3>
              <p className="text-muted-foreground font-sans">Ceremony At 4:00 PM</p>
            </div>

            {/* Venue Card */}
            <div className="bg-card rounded-lg p-8 text-center shadow-sm border border-border hover:shadow-md transition-shadow animate-fade-in-up" style={{animationDelay: '0.5s'}}>
              <MapPin className="w-8 h-8 text-primary mx-auto mb-4" />
              <h3 className="font-serif text-xl text-foreground mb-2">The Venue</h3>
              <p className="text-muted-foreground font-sans">Andulsia Venue,</p>
              <p className="text-muted-foreground font-sans">Glass house</p>
            </div>
          </div>
        </div>
      </section>

      {/* Event Details Cards */}
      <section className="py-16 px-6 bg-secondary/50">
        <div className="container mx-auto max-w-4xl">
          <div className="grid md:grid-cols-2 gap-6">
            {/* English Card */}
            <div className="bg-card rounded-lg p-10 text-center shadow-sm border border-border animate-fade-in-left">
              <h3 className="font-serif text-lg tracking-[0.15em] uppercase text-foreground mb-1">Date:</h3>
              <p className="font-serif text-lg text-foreground mb-6">Saturday, 21 March, 2026</p>

              <h3 className="font-serif text-lg tracking-[0.15em] uppercase text-foreground mb-1">Venue:</h3>
              <p className="font-serif text-lg text-foreground mb-6">Andulsia Venue, Glass House</p>

              <h3 className="font-serif text-lg tracking-[0.15em] uppercase text-foreground mb-1">Ceremony Begins:</h3>
              <p className="font-serif text-lg text-foreground">4:00 PM</p>
            </div>

            {/* Arabic Card */}
            <div className="bg-card rounded-lg p-10 text-center shadow-sm border border-border animate-fade-in-right" dir="rtl">
              <p className="font-serif text-xl text-foreground mb-6 leading-relaxed">
                اللهم بارك لهما وبارك عليها واجمع بينهم في خير
              </p>
              <p className="font-serif text-lg text-foreground mb-6 leading-relaxed">
                بكل الحب ندعوكم لحضور
                <br />
                حفل زفاف فرح ومهند
              </p>
              <p className="font-serif text-lg text-foreground mb-6 leading-relaxed">
                وذلك يوم السبت 21 مارس 2026
                <br />
                في تمام الساعة الرابعة مساءً
              </p>
              <p className="font-serif text-lg text-foreground leading-relaxed">
                في Andulsia Venue, Glass House
              </p>
            </div>
          </div>

          {/* Location Button */}
          <div className="text-center mt-12 animate-scale-in" style={{animationDelay: '0.4s'}}>
            <Button asChild size="lg" className="tracking-[0.15em] uppercase text-sm font-sans">
              <a href="https://www.google.com/maps/place/30%C2%B005'58.0%22N+31%C2%B004'33.1%22E/@30.099439,31.0732931,17z/data=!3m1!4b1!4m4!3m3!8m2!3d30.099439!4d31.075868!18m1!1e1?entry=tts&g_ep=EgoyMDI2MDIyNC4wIPu8ASoASAFQAw%3D%3D&skid=84504e79-70c6-4f83-992c-6aadda11a66b" target="_blank" rel="noopener noreferrer">
                <MapPin className="w-4 h-4 mr-2" />
                Location
                <ExternalLink className="w-3 h-3 ml-2" />
              </a>
            </Button>
          </div>
        </div>
      </section>

            {/* RSVP Banner */}
      <section
        className="relative py-32 px-6 flex items-center justify-center animate-fade-in-up"
        style={{ backgroundImage: `url(${heroBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative z-10 bg-white/20 backdrop-blur-sm rounded-xl px-16 py-14 text-center max-w-lg w-full">
          <p className="font-serif text-2xl text-white mb-8 leading-relaxed" dir="rtl">
            يسعدنا استلام تأكيد حضوركم
          </p>
          <Button asChild size="lg" variant="secondary" className="w-full tracking-[0.15em] uppercase text-sm font-sans">
            <Link to="/rsvp">RSVP</Link>
          </Button>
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

export default Details;
