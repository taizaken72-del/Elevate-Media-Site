import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useSubmitContact } from "@workspace/api-client-react";
import { CheckCircle2, Loader2 } from "lucide-react";

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  businessName: z.string().min(1, "Business Name is required"),
  email: z.string().email("Valid email is required").or(z.literal("")),
  phone: z.string().min(1, "Phone number is required"),
  message: z.string().min(1, "Please tell us a bit about what you need"),
});

export default function ContactForm() {
  const { mutate, isPending, isSuccess, isError } = useSubmitContact();
  
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      businessName: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    mutate({ data: values });
  }

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 space-y-4 h-full min-h-[400px]">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-slate-900">Request Sent!</h3>
        <p className="text-slate-600">
          Thanks for reaching out. We'll get back to you shortly with next steps for your free preview.
        </p>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
        {isError && (
          <div className="p-3 bg-red-50 text-red-600 rounded-md border border-red-100 text-sm">
            Something went wrong. Please try again or contact us directly.
          </div>
        )}
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-800">Your Name *</FormLabel>
                <FormControl>
                  <Input placeholder="John Doe" className="bg-white" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="businessName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-800">Business Name *</FormLabel>
                <FormControl>
                  <Input placeholder="John's Plumbing" className="bg-white" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-800">Phone Number *</FormLabel>
                <FormControl>
                  <Input type="tel" placeholder="(555) 123-4567" className="bg-white" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-slate-800">Email Address</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="john@example.com" className="bg-white" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-slate-800">What do you need help with? *</FormLabel>
              <FormControl>
                <Textarea 
                  placeholder="Tell us a bit about your business and what you're looking for..." 
                  className="min-h-[120px] bg-white resize-y" 
                  {...field} 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button 
          type="submit" 
          disabled={isPending}
          className="w-full h-12 text-base font-semibold"
        >
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
              Sending Request...
            </>
          ) : (
            "Request Free Preview"
          )}
        </Button>
      </form>
    </Form>
  );
}