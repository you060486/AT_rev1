import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Github, Linkedin, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const contacts = [
  {
    icon: Mail,
    label: 'Email',
    value: 'andrey@ryzhov.dev',
    href: 'mailto:andrey@ryzhov.dev'
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/andreyryzhov',
    href: 'https://github.com'
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/andreyryzhov',
    href: 'https://linkedin.com'
  },
  {
    icon: Send,
    label: 'Telegram',
    value: '@andreyryzhov',
    href: 'https://t.me/andreyryzhov'
  }
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'top 50%',
          scrub: 1
        },
        opacity: 0,
        y: 100,
        ease: 'power3.out'
      });

      gsap.from('.contact-item', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'top 40%',
          scrub: 1
        },
        opacity: 0,
        y: 50,
        stagger: 0.15,
        ease: 'power3.out'
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="min-h-screen py-24 px-8 flex items-center"
      data-testid="contact-section"
    >
      <div className="max-w-4xl mx-auto w-full text-center space-y-16">
        <h2
          ref={titleRef}
          className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight"
          data-testid="contact-title"
        >
          Давайте работать вместе
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
          {contacts.map((contact, index) => {
            const Icon = contact.icon;
            return (
              <a
                key={index}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item group"
                data-testid={`contact-link-${index}`}
              >
                <div className="p-8 rounded-md border border-border hover-elevate active-elevate-2 transition-all flex flex-col items-center gap-4">
                  <Icon className="w-12 h-12 text-primary" />
                  <div className="space-y-1">
                    <div className="text-sm uppercase tracking-wide text-muted-foreground">
                      {contact.label}
                    </div>
                    <div className="font-medium group-hover:text-primary transition-colors">
                      {contact.value}
                    </div>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        <div className="contact-item pt-8">
          <Button
            size="lg"
            onClick={() => console.log('Send message clicked')}
            className="min-w-[200px]"
            data-testid="button-send-message"
          >
            Написать мне
          </Button>
        </div>
      </div>
    </section>
  );
}
