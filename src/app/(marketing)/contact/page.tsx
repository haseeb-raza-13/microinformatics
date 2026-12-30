"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { PageHero } from "@/components/shared/page-hero";
import { toast } from "@/components/ui/toaster";
import { siteConfig } from "@/constants/site";
import { Mail, MapPin, CheckCircle2, Phone } from "lucide-react";
import { contactSchema, type ContactInput } from "@/lib/validations";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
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
        reset();
      } else {
        const body = await res.json();
        toast({ title: "Failed to send", description: body.error, variant: "error" });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHero
        badge="Get in Touch"
        title="Let's Build Something"
        titleHighlight="Together"
        description="Have a question, project idea, or want to learn more about our courses and services? Reach out!"
      />

      <section className="py-16 bg-white">
        <div className="container-wide">
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {/* Form */}
            <div>
              {sent ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <CheckCircle2 className="w-16 h-16 text-[#F07000] mb-4" />
                  <h3 className="text-xl font-bold text-[#0f172a] mb-2">Message Sent!</h3>
                  <p className="text-[#64748b]">We&apos;ll get back to you within 24-48 hours.</p>
                  <button
                    className="mt-6 text-sm text-[#D44500] hover:underline"
                    onClick={() => setSent(false)}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <Label>Full Name *</Label>
                      <Input placeholder="John Doe" error={!!errors.name} {...register("name")} />
                      {errors.name && <p className="text-xs text-[#ef4444]">{errors.name.message}</p>}
                    </div>
                    <div className="space-y-1.5">
                      <Label>Email *</Label>
                      <Input type="email" placeholder="you@example.com" error={!!errors.email} {...register("email")} />
                      {errors.email && <p className="text-xs text-[#ef4444]">{errors.email.message}</p>}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label>Phone (optional)</Label>
                    <Input placeholder="+92 3XX XXXXXXX" {...register("phone")} />
                  </div>

                  <div className="space-y-1.5">
                    <Label>Subject *</Label>
                    <Input placeholder="e.g. Course inquiry, Project collaboration..." error={!!errors.subject} {...register("subject")} />
                    {errors.subject && <p className="text-xs text-[#ef4444]">{errors.subject.message}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <Label>Message *</Label>
                    <Textarea
                      placeholder="Tell us more about your needs..."
                      className="min-h-[120px]"
                      error={!!errors.message}
                      {...register("message")}
                    />
                    {errors.message && <p className="text-xs text-[#ef4444]">{errors.message.message}</p>}
                  </div>

                  <Button type="submit" variant="gradient" size="lg" className="w-full" disabled={loading}>
                    {loading ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              )}
            </div>

            {/* Info */}
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-[#0f172a] mb-4">Contact Information</h3>
                <div className="space-y-4">
                  {[
                    { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
                    { icon: Phone, label: "Phone / WhatsApp", value: siteConfig.phone, href: siteConfig.phoneHref },
                    { icon: MapPin, label: "Head Office", value: siteConfig.address },
                  ].map(({ icon: Icon, label, value, href }) => (
                    <div key={label} className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#D44500]/10 border border-[#D44500]/20 flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5 text-[#D44500]" />
                      </div>
                      <div>
                        <p className="text-xs text-[#94a3b8] font-medium uppercase tracking-wider mb-0.5">{label}</p>
                        {href ? (
                          <a href={href} className="text-sm text-[#0f172a] hover:text-[#B83C00] transition-colors">{value}</a>
                        ) : (
                          <p className="text-sm text-[#334155]">{value}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#e2e8f0] bg-white shadow-sm p-5">
                <h4 className="font-semibold text-[#0f172a] mb-3">Incubated At</h4>
                {siteConfig.incubators.map((inc) => (
                  <div key={inc.short} className="flex items-center gap-3 py-2 border-b border-[#e2e8f0] last:border-0">
                    <div className="w-2 h-2 rounded-full bg-gradient-to-r from-[#D44500] to-[#F07000]" />
                    <p className="text-sm text-[#334155]">{inc.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
