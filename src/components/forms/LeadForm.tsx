"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { Heading, Text } from "@/components/ds";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FormField } from "@/components/ui/form-field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

interface LeadFormProps {
  source: string;
  title?: string;
  buttonText?: string;
  children?: React.ReactNode;
  lang?: "en" | "fr";
}

export default function LeadForm({
  source,
  title,
  buttonText,
  lang = "en",
  children,
}: LeadFormProps) {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const isFr = lang === "fr";
  const defaultTitle = isFr ? "Contactez-nous" : "Get in touch";
  const defaultBtnText = isFr ? "Envoyer" : "Submit Request";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.currentTarget);
    const data: Record<string, string> = { source, lang };
    formData.forEach((value, key) => {
      data[key] = value.toString();
    });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setStatus("success");
      } else {
        throw new Error(
          result.error ||
            (isFr ? "Échec de l'envoi du formulaire" : "Failed to submit form")
        );
      }
    } catch (error: unknown) {
      const msg =
        error instanceof Error
          ? error.message
          : isFr
          ? "Une erreur s'est produite. Veuillez réessayer."
          : "Something went wrong. Please try again.";
      setErrorMessage(msg);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center gap-gutter-sm py-12 text-center">
          <CheckCircle2
            strokeWidth={1.75}
            className="size-10 text-primary"
            aria-hidden="true"
          />
          <Heading as="h3" variant="headline-sm">
            {isFr ? "Merci !" : "Thank You!"}
          </Heading>
          <Text variant="body-sm" muted className="max-w-md">
            {isFr
              ? "Nous avons bien reçu votre demande. Un membre de notre équipe vous contactera sous peu."
              : "We have successfully received your request. A member of our team will contact you shortly."}
          </Text>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="gap-gutter-xs">
        <CardTitle className="font-headline text-headline-sm">
          {title || defaultTitle}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-gutter-md">
        {status === "error" && (
          <Alert variant="destructive">
            <AlertCircle className="size-4" />
            <AlertTitle>{isFr ? "Erreur" : "Submission failed"}</AlertTitle>
            <AlertDescription>{errorMessage}</AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <FormField
            id="lead-fullName"
            label={isFr ? "Nom complet *" : "Full name *"}
          >
            <Input
              id="lead-fullName"
              type="text"
              name="fullName"
              required
              placeholder={isFr ? "Nom complet" : "Your full name"}
            />
          </FormField>

          <FormField
            id="lead-email"
            label={isFr ? "Adresse e-mail *" : "Email address *"}
          >
            <Input
              id="lead-email"
              type="email"
              name="email"
              required
              placeholder={isFr ? "vous@societe.com" : "you@company.com"}
            />
          </FormField>

          <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
            <FormField
              id="lead-phone"
              label={
                isFr
                  ? "WhatsApp / Téléphone (facultatif)"
                  : "WhatsApp / Phone (optional)"
              }
            >
              <Input
                id="lead-phone"
                type="tel"
                name="phone"
                placeholder="+44 7447 488755"
              />
            </FormField>

            <FormField
              id="lead-companyName"
              label={
                isFr
                  ? "Nom de la société (facultatif)"
                  : "Company name (optional)"
              }
            >
              <Input
                id="lead-companyName"
                type="text"
                name="companyName"
                placeholder={isFr ? "Votre société" : "Your company"}
              />
            </FormField>
          </div>

          <FormField
            id="lead-message"
            label={
              isFr
                ? "Comment pouvons-nous vous aider ? (facultatif)"
                : "How can we help you? (optional)"
            }
          >
            <Textarea
              id="lead-message"
              name="message"
              rows={4}
              placeholder={
                isFr
                  ? "Décrivez brièvement votre projet ou votre question..."
                  : "Tell us briefly about your company or question..."
              }
            />
          </FormField>

          {children}

          <Text variant="body-sm" muted>
            {isFr
              ? "En soumettant ce formulaire, vous acceptez notre politique de confidentialité et nos conditions de service."
              : "By submitting this form, you agree to our privacy policy and terms of service."}
          </Text>

          <Button
            type="submit"
            size="lg"
            disabled={status === "loading"}
            className="w-full"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="animate-spin" strokeWidth={1.75} />
                <span>{isFr ? "Envoi..." : "Sending..."}</span>
              </>
            ) : (
              <span>{buttonText || defaultBtnText}</span>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
