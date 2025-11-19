import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Linkedin, Github, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { apiRequest } from '@/lib/queryClient';
import { insertContactMessageSchema, type InsertContactMessage } from '@shared/schema';

export function Contact() {
  const { toast } = useToast();

  const form = useForm<InsertContactMessage>({
    resolver: zodResolver(insertContactMessageSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  const submitMutation = useMutation({
    mutationFn: async (data: InsertContactMessage) => {
      return apiRequest('POST', '/api/contact', data);
    },
    onSuccess: () => {
      toast({
        title: 'Message sent!',
        description: 'Thank you for reaching out. I\'ll get back to you soon.',
      });
      form.reset();
    },
    onError: () => {
      toast({
        title: 'Error',
        description: 'Failed to send message. Please try again.',
        variant: 'destructive',
      });
    },
  });

  const onSubmit = (data: InsertContactMessage) => {
    submitMutation.mutate(data);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 animate-fade-in-up">
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 gradient-text"
            data-testid="text-contact-title"
          >
            Get In Touch
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-contact-subtitle">
            Have a project in mind? Let's create something amazing together
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
          {/* Contact Form */}
          <Card className="glass-strong p-4 sm:p-6 md:p-8 animate-fade-in-up">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground">Name</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          disabled={submitMutation.isPending}
                          className="glass bg-background/50 border-foreground/20 focus:border-highlight"
                          placeholder="Your name"
                          data-testid="input-name"
                        />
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
                      <FormLabel className="text-foreground">Email</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          type="email"
                          disabled={submitMutation.isPending}
                          className="glass bg-background/50 border-foreground/20 focus:border-highlight"
                          placeholder="your.email@example.com"
                          data-testid="input-email"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-foreground">Message</FormLabel>
                      <FormControl>
                        <Textarea
                          {...field}
                          disabled={submitMutation.isPending}
                          rows={6}
                          className="glass bg-background/50 border-foreground/20 focus:border-highlight resize-none"
                          placeholder="Tell me about your project..."
                          data-testid="input-message"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  disabled={submitMutation.isPending}
                  className="w-full bg-primary hover:bg-primary/90 glow-primary"
                  data-testid="button-submit-contact"
                >
                  {submitMutation.isPending ? (
                    'Sending...'
                  ) : (
                    <>
                      <Send className="mr-2" size={16} />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </Card>

          {/* Contact Info */}
          <div
            className="space-y-4 sm:space-y-6 md:space-y-8 animate-fade-in-up"
            style={{ animationDelay: '200ms' }}
          >
            <Card className="glass-strong p-4 sm:p-6 hover-elevate transition-all">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-md bg-primary/10 text-primary">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Email</h3>
                  <a
                    href="mailto:hello@example.com"
                    className="text-muted-foreground hover:text-highlight transition-colors"
                    data-testid="link-email-card"
                  >
                    hello@example.com
                  </a>
                </div>
              </div>
            </Card>

            <Card className="glass-strong p-6 hover-elevate transition-all">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-md bg-primary/10 text-primary">
                  <Linkedin size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    LinkedIn
                  </h3>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-highlight transition-colors"
                    data-testid="link-linkedin-card"
                  >
                    Connect with me
                  </a>
                </div>
              </div>
            </Card>

            <Card className="glass-strong p-6 hover-elevate transition-all">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-md bg-primary/10 text-primary">
                  <Github size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    GitHub
                  </h3>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-highlight transition-colors"
                    data-testid="link-github-card"
                  >
                    View my projects
                  </a>
                </div>
              </div>
            </Card>

            <Card className="glass-strong p-6">
              <h3 className="font-semibold text-foreground mb-4">
                Let's Collaborate
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I'm always excited to work on new projects and collaborate with
                talented people. Whether you need a web application, a game, or
                something in between, let's create something extraordinary
                together.
              </p>
              <p className="text-sm text-muted-foreground">
                Response time: Usually within 24 hours
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
