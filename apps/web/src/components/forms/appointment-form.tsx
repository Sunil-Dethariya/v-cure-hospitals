"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { doctors, services } from "@/data/site";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  phone: z.string().min(8, "Please enter a valid phone number"),
  doctor: z.string().min(1, "Select a doctor"),
  service: z.string().min(1, "Select a service"),
  date: z.string().min(1, "Select a preferred date"),
  message: z.string().optional(),
});

type AppointmentFormValues = z.infer<typeof schema>;

export function AppointmentForm() {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(schema),
  });

  function onSubmit() {
    setSubmitted(true);
    reset();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full Name" error={errors.name?.message}>
          <Input placeholder="Your name" {...register("name")} className="h-12 rounded-xl bg-white" />
        </Field>
        <Field label="Mobile Number" error={errors.phone?.message}>
          <Input placeholder="+91" {...register("phone")} className="h-12 rounded-xl bg-white" />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Doctor" error={errors.doctor?.message}>
          <Select onValueChange={(value) => setValue("doctor", String(value), { shouldValidate: true })}>
            <SelectTrigger className="h-12 w-full rounded-xl bg-white">
              <SelectValue placeholder="Select doctor" />
            </SelectTrigger>
            <SelectContent>
              {doctors.map((doctor) => (
                <SelectItem key={doctor.slug} value={doctor.name}>
                  {doctor.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field label="Service" error={errors.service?.message}>
          <Select onValueChange={(value) => setValue("service", String(value), { shouldValidate: true })}>
            <SelectTrigger className="h-12 w-full rounded-xl bg-white">
              <SelectValue placeholder="Select service" />
            </SelectTrigger>
            <SelectContent>
              {services.map((service) => (
                <SelectItem key={service.slug} value={service.title}>
                  {service.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
      </div>

      <Field label="Preferred Date" error={errors.date?.message}>
        <Input type="date" {...register("date")} className="h-12 rounded-xl bg-white" />
      </Field>

      <Field label="Message">
        <Textarea placeholder="Tell us briefly about your concern" {...register("message")} className="min-h-28 rounded-xl bg-white" />
      </Field>

      {submitted ? (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          Appointment inquiry received. Backend email delivery will connect in the API phase.
        </div>
      ) : null}

      <Button disabled={isSubmitting} className="h-12 rounded-full bg-[#0B6AAE] hover:bg-[#0D5C91]">
        <CalendarCheck className="size-4" />
        Send Appointment Inquiry
      </Button>
    </form>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-2 text-sm font-medium text-slate-700">
      {label}
      {children}
      {error ? <span className="text-xs font-medium text-[#FF3B30]">{error}</span> : null}
    </label>
  );
}
