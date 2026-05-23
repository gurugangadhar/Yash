"use client";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";

const formSchema = z.object({
  email: z.string().nonempty("Email is required").email("Invalid email format"),
  message: z.string().nonempty("Message is required"),
});

export default function ContactMeForm() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      message: "",
    },
  });

  // Use a sensible default so the form remains usable in local development.
  const DEFAULT_FORMSPREE_URL = "https://formspree.io/f/mzdwvgle";
  const formspreeUrl = process.env.NEXT_PUBLIC_FORM_SPREE_URL || DEFAULT_FORMSPREE_URL;

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const response = await fetch(formspreeUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      toast.success("Message sent successfully!", {
        description: "Thanks for reaching out. I will get back to you soon.",
      });
      form.reset();
    } catch {
      toast.error("Submission failed", {
        description: "Please try again in a moment.",
      });
    }
  };

  const onInvalid = (errors: typeof form.formState.errors) => {
    if (!errors.email && !errors.message) {
      return;
    }

    toast.error("You forgot something!", {
      description: `Looks like you forgot to enter a valid ${
        errors.email ? "email" : "message"
      }.`,
    });
  };

  return (
    <>
      {!process.env.NEXT_PUBLIC_FORM_SPREE_URL && (
        <div className="py-6">
          <div className="text-sm border border-amber-400 rounded-md p-4 bg-amber-50">
            <p>
              Formspree is not configured. The form will use a development endpoint from
              <span className="font-bold"> .env.example</span>.
            </p>
            <p className="mt-2">
              For a production setup, copy the value from <span className="font-bold underline">.env.example</span> into
              <span className="font-bold underline"> .env.local</span> and replace the ID.
            </p>
            <pre className="mt-3 p-3 bg-slate-50 rounded text-xs overflow-auto">
              <code>NEXT_PUBLIC_FORM_SPREE_URL=https://formspree.io/f/your-id-here</code>
            </pre>
          </div>
        </div>
      )}

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit, onInvalid)}
          className="space-y-8 max-w-3xl mx-auto py-10"
        >
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <div className="flex flex-col gap-y-2 items-start">
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    placeholder="example-email@gmail.com"
                    type="email"
                    {...field}
                  />
                </FormControl>
              </div>
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <div className="flex flex-col gap-y-2 items-start">
                <FormLabel>Message</FormLabel>
                <FormControl>
                  <Textarea
                    rows={5}
                    placeholder="Hi! I really like your work and want to discuss some things...."
                    className="resize-none"
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  Ask me anything you would like. I always respond :D
                </FormDescription>
              </div>
            </FormItem>
          )}
        />
        <Button type="submit" size="lg" disabled={form.formState.isSubmitting}>
          {form.formState.isSubmitting ? "Submitting..." : "Submit"}
        </Button>
      </form>
    </Form>
  </>
  );
}
