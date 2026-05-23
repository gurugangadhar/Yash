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

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const response = await fetch(process.env.NEXT_PUBLIC_FORM_SPREE_URL!, {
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

  if (!process.env.NEXT_PUBLIC_FORM_SPREE_URL) {
    return (
      <div className="py-6">
        <p className="text-sm border border-red-500 rounded-md p-4">
          Formspree is not configured. Please check the{" "}
          <span className="font-bold underline">.env.local</span> file.
        </p>
      </div>
    );
  }

  return (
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
  );
}
