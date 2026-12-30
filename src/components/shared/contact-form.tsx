"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "@/components/ui/toaster";
import { contactSchema, type ContactInput } from "@/lib/validations";

export function ContactForm({ subject }: { subject: string }) {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { subject },
  });

  const onSubmit = async (data: ContactInput) => {
    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setSent(true);
        reset({ subject: "" });
      } else {
        const body = await res.json().catch(() => null);
        toast({ title: "Your message was not sent", description: body?.error ?? "Please try again, or email us.", variant: "error" });
      }
    } catch {
      toast({ title: "Your message was not sent", description: "Check your connection and try again.", variant: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
              {sent ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <CheckCircle2 className="w-16 h-16 text-primary mb-4" />
                  <h3 className="text-xl font-bold text-ink mb-2">Message sent</h3>
                  <p className="text-muted">Thank you. We will reply by email.</p>
                  <button
                    className="mt-6 text-sm text-primary hover:underline"
                    onClick={() => setSent(false)}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label htmlFor="contact-name">Full name</Label>
                      <Input id="contact-name" placeholder="Your name" error={!!errors.name} {...register("name")} />
                      {errors.name && <p className="text-sm text-error" role="alert">{errors.name.message}</p>}
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="contact-email">Email</Label>
                      <Input id="contact-email" type="email" placeholder="you@example.com" error={!!errors.email} {...register("email")} />
                      {errors.email && <p className="text-sm text-error" role="alert">{errors.email.message}</p>}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="contact-phone">Phone (optional)</Label>
                    <Input id="contact-phone" placeholder="+92 3XX XXXXXXX" {...register("phone")} />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="contact-subject">Subject</Label>
                    <Input id="contact-subject" placeholder="e.g. Course inquiry, Project collaboration..." error={!!errors.subject} {...register("subject")} />
                    {errors.subject && <p className="text-sm text-error" role="alert">{errors.subject.message}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="contact-message">Message</Label>
                    <Textarea id="contact-message"
                      placeholder="Your city, what you study or do, and how we can help"
                      className="min-h-[120px]"
                      error={!!errors.message}
                      {...register("message")}
                    />
                    {errors.message && <p className="text-sm text-error" role="alert">{errors.message.message}</p>}
                  </div>

                  <Button type="submit" variant="gradient" size="lg" className="w-full" disabled={loading}>
                    {loading ? "Sending..." : "Send message"}
                  </Button>
                </form>
              )}
    </div>
  );
}
