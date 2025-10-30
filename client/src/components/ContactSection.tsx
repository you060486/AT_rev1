import { useEffect, useRef } from 'react';
import { useQuery } from '@tanstack/react-query';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Send, Github, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ContactContent } from '@shared/schema';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  const { data: content } = useQuery<ContactContent>({
    queryKey: ['/api/content/contact'],
  });

  const contacts = content?.contacts || [];
  const iconMap = { Mail, Send, Github, Linkedin };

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
        y: 60,
        ease: 'power3.out'
      });

      gsap.from('.contact-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'top 40%',
          scrub: 1
        },
        opacity: 0,
        y: 40,
        stagger: 0.1,
        ease: 'power3.out'
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 bg-muted/30"
      data-testid="contact-section"
    >
      <div className="max-w-4xl mx-auto text-center space-y-16">
        <div>
          <div className="inline-block px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-semibold mb-4">
            {content?.sectionBadge || '📬 Связаться'}
          </div>
          <h2
            ref={titleRef}
            className="text-5xl md:text-6xl font-bold tracking-tight mb-4"
            data-testid="contact-title"
          >
            {content?.sectionTitle || 'Давайте создадим что-то крутое вместе!'}
          </h2>
          <p className="text-xl text-muted-foreground">
            {content?.sectionSubtitle || 'Всегда открыт к интересным проектам и новым знакомствам ✨'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {contacts.map((contact, index) => {
            const Icon = iconMap[contact.icon] || Mail;
            const colors = [
              'from-blue-500 to-cyan-500',
              'from-sky-400 to-blue-500',
              'from-gray-700 to-gray-900',
              'from-blue-600 to-blue-800'
            ];
            return (
              <a
                key={contact.id}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card group block"
                data-testid={`contact-link-${index}`}
              >
                <div className="p-8 bg-white rounded-3xl border border-border shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${colors[index % colors.length]} mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                      {contact.label}
                    </div>
                    <div className="font-semibold text-lg group-hover:text-primary transition-colors">
                      {contact.value}
                    </div>
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        <div className="contact-card pt-8">
          <Button
            size="lg"
            onClick={() => window.location.href = `mailto:${content?.ctaButtonEmail || 'a.rizhov2020@gmail.com'}`}
            className="rounded-full px-8 hover:shadow-lg hover:scale-105 transition-all text-lg"
            data-testid="button-send-message"
          >
            {content?.ctaButtonText || 'Написать мне'}
          </Button>
        </div>
      </div>
    </section>
  );
}
