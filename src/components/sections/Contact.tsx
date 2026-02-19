import Reveal from "@/components/Reveal";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import InteractiveSection from "@/components/InteractiveSection";
const schema = z.object({
  name: z.string().min(2, "Please enter at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  message: z.string().min(10, "Please enter at least 10 characters"),
});  

type FormValues = z.infer<typeof schema>;

export default function Contact() {
  const { toast } = useToast();
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormValues>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormValues) => {
    await new Promise((r) => setTimeout(r, 600));
    toast({ title: "Message sent!", description: "Thanks for reaching out — I'll get back to you soon." });
    reset();
  };

  return (
    <InteractiveSection id="contact" ariaLabel="Contact" className="scroll-mt-24 bg-gradient-to-t from-background to-secondary/20">
      <div className="mx-auto max-w-3xl px-6">
        <Reveal>
          <h2 className="font-display text-3xl md:text-4xl">Contact Me</h2>
        </Reveal>
        <Reveal delay={120}>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 grid gap-4">
            <div>
              <label className="block text-sm mb-2">Name</label>
              <Input placeholder="Your name" aria-invalid={!!errors.name} {...register("name")} />
              {errors.name && <p className="mt-1 text-sm text-destructive">{errors.name.message}</p>}
            </div>
            <div>
              <label className="block text-sm mb-2">Email</label>
              <Input placeholder="you@example.com" type="email" aria-invalid={!!errors.email} {...register("email")} />
              {errors.email && <p className="mt-1 text-sm text-destructive">{errors.email.message}</p>}
            </div>
            <div>
              <label className="block text-sm mb-2">Message</label>
              <Textarea placeholder="Tell me about your project..." rows={6} aria-invalid={!!errors.message} {...register("message")} />
              {errors.message && <p className="mt-1 text-sm text-destructive">{errors.message.message}</p>}
            </div>
            <div>
              <Button type="submit" size="lg" disabled={isSubmitting} className="hover-scale">
                {isSubmitting ? "Sending..." : "Send Message"}
              </Button>
            </div>
          </form>
        </Reveal>
      </div>
    </InteractiveSection>
  );
}
