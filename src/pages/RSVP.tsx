import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Heart, CheckCircle2, Loader2, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { supabase } from "@/lib/supabase";
import heroBg from "@/assets/hero-bg.jpg";

const schema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  attending: z.enum(["yes", "no"], { required_error: "Please select your attendance" }),
  guest_count: z.number().min(0).max(20),
  wish: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const RSVP = () => {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { guest_count: 0 },
  });

  const attending = watch("attending");
  const guestCount = watch("guest_count");

  const onSubmit = async (data: FormValues) => {
    setServerError(null);
    const { error } = await supabase.from("rsvp").insert({
      name: data.name,
      attending: data.attending === "yes",
      guest_count: data.attending === "yes" ? data.guest_count : 0,
      wish: data.wish ?? "",
    });
    if (error) {
      setServerError("Something went wrong. Please try again.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <main className="pt-16">
      {/* Hero Banner */}
      <section className="relative h-52 md:h-64 flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        <div className="absolute inset-0 bg-foreground/50" />
        <div className="relative z-10 text-center px-6 animate-fade-in-up">
          <Heart className="w-8 h-8 text-primary-foreground/80 mx-auto mb-3" />
          <h1 className="font-serif text-4xl md:text-5xl text-primary-foreground">RSVP</h1>
          <p className="font-display tracking-[0.15em] text-primary-foreground/80 mt-2 text-sm">
            We would be honored by your presence
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 px-6">
        <div className="container mx-auto max-w-lg">
          {submitted ? (
            /* ── Success State ── */
            <div className="text-center animate-fade-in-up py-12">
              <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-6" />
              <h2 className="font-serif text-3xl text-foreground mb-3">Thank You!</h2>
              <p className="font-sans text-muted-foreground leading-relaxed">
                Your RSVP has been received. We can't wait to celebrate with you on{" "}
                <span className="text-foreground font-medium">March 21, 2026</span>.
              </p>
            </div>
          ) : (
            /* ── Form ── */
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 animate-fade-in-up">
              <div className="text-center mb-2">
                <Heart className="w-8 h-8 text-primary mx-auto" />
              </div>

              {/* Name */}
              <div className="space-y-2">
                <Label htmlFor="name" className="font-sans text-sm tracking-wide uppercase text-muted-foreground">
                  Full Name
                </Label>
                <Input
                  id="name"
                  placeholder="Your name"
                  className="font-sans"
                  {...register("name")}
                />
                {errors.name && (
                  <p className="text-destructive text-xs font-sans">{errors.name.message}</p>
                )}
              </div>

              {/* Attendance Toggle */}
              <div className="space-y-3">
                <Label className="font-sans text-sm tracking-wide uppercase text-muted-foreground">
                  Will you be attending?
                </Label>
                <div className="flex gap-3">
                  {(["yes", "no"] as const).map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setValue("attending", val, { shouldValidate: true })}
                      className={[
                        "flex-1 py-3 rounded border font-sans text-sm tracking-[0.15em] uppercase transition-all duration-200",
                        attending === val
                          ? "border-foreground bg-foreground text-background"
                          : "border-border text-muted-foreground hover:border-foreground/50",
                      ].join(" ")}
                    >
                      {val === "yes" ? "Joyfully Accept" : "Regretfully Decline"}
                    </button>
                  ))}
                </div>
                {errors.attending && (
                  <p className="text-destructive text-xs font-sans">{errors.attending.message}</p>
                )}
              </div>

              {/* Guest Count — only shown when attending */}
              {attending === "yes" && (
                <div className="space-y-2 animate-fade-in-up">
                  <Label className="font-sans text-sm tracking-wide uppercase text-muted-foreground">
                    Additional Guests
                  </Label>
                  <p className="text-xs text-muted-foreground font-sans">
                    How many people will be joining you?
                  </p>
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setValue("guest_count", Math.max(0, guestCount - 1))}
                      className="w-9 h-9 rounded border border-border flex items-center justify-center text-muted-foreground hover:border-foreground/50 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="font-serif text-2xl w-8 text-center">{guestCount}</span>
                    <button
                      type="button"
                      onClick={() => setValue("guest_count", Math.min(20, guestCount + 1))}
                      className="w-9 h-9 rounded border border-border flex items-center justify-center text-muted-foreground hover:border-foreground/50 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Wish / Message */}
              <div className="space-y-2">
                <Label htmlFor="wish" className="font-sans text-sm tracking-wide uppercase text-muted-foreground">
                  Leave a Wish <span className="normal-case text-muted-foreground/60">(optional)</span>
                </Label>
                <Textarea
                  id="wish"
                  placeholder="Write the couple a heartfelt message..."
                  className="font-sans resize-none min-h-[120px]"
                  {...register("wish")}
                />
              </div>

              {/* Server Error */}
              {serverError && (
                <p className="text-destructive text-sm font-sans text-center">{serverError}</p>
              )}

              {/* Submit */}
              <Button
                type="submit"
                disabled={isSubmitting}
                size="lg"
                className="w-full tracking-[0.2em] uppercase text-sm py-6 font-sans"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Send RSVP"
                )}
              </Button>
            </form>
          )}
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

export default RSVP;
