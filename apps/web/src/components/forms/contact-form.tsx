"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  name: z.string().min(2),
  phone: z.string().min(8),
  message: z.string().min(8),
});

type ContactValues = z.infer<typeof schema>;

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, reset, formState } = useForm<ContactValues>({
    resolver: zodResolver(schema),
  });

  function onSubmit() {
    setSent(true);
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
      <Input placeholder="Full name" {...register("name")} className="h-12 rounded-xl bg-white" />
      <Input placeholder="Mobile number" {...register("phone")} className="h-12 rounded-xl bg-white" />
      <Textarea placeholder="How can we help you?" {...register("message")} className="min-h-32 rounded-xl bg-white" />
      {sent ? <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800">Message prepared successfully. API connection comes in backend phase.</p> : null}
      <Button disabled={formState.isSubmitting} className="h-12 rounded-full bg-[#0B6AAE] hover:bg-[#0D5C91]">
        <Send className="size-4" />
        Send Message
      </Button>
    </form>
  );
}
