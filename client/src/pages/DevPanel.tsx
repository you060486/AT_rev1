import { useState, useEffect } from 'react';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useLocation } from 'wouter';
import { queryClient, apiRequest } from '@/lib/queryClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Plus, Trash2, LogOut, Upload } from 'lucide-react';
import type { IntroContent, HeroContent, PortfolioContent, AboutContent, ContactContent, Project, Skill, ContactItem } from '@shared/schema';

export default function DevPanel() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('intro');

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('admin_authenticated') === 'true';
    if (!isAuthenticated) {
      setLocation('/login');
    }
  }, [setLocation]);

  const handleLogout = () => {
    localStorage.removeItem('admin_authenticated');
    setLocation('/');
    toast({
      title: 'Выход выполнен',
      description: 'Вы вышли из админ-панели',
    });
  };

  const { data: introContent, isLoading: introLoading } = useQuery<IntroContent>({
    queryKey: ['/api/content/intro'],
  });

  const { data: heroContent, isLoading: heroLoading } = useQuery<HeroContent>({
    queryKey: ['/api/content/hero'],
  });

  const { data: portfolioContent, isLoading: portfolioLoading } = useQuery<PortfolioContent>({
    queryKey: ['/api/content/portfolio'],
  });

  const { data: aboutContent, isLoading: aboutLoading } = useQuery<AboutContent>({
    queryKey: ['/api/content/about'],
  });

  const { data: contactContent, isLoading: contactLoading } = useQuery<ContactContent>({
    queryKey: ['/api/content/contact'],
  });

  const updateIntroMutation = useMutation({
    mutationFn: async (data: IntroContent) => {
      return await apiRequest('PUT', '/api/content/intro', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/content/intro'] });
      toast({ title: 'Успешно сохранено!', description: 'Intro секция обновлена' });
    },
  });

  const updateHeroMutation = useMutation({
    mutationFn: async (data: HeroContent) => {
      return await apiRequest('PUT', '/api/content/hero', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/content/hero'] });
      toast({ title: 'Успешно сохранено!', description: 'Hero секция обновлена' });
    },
  });

  const updatePortfolioMutation = useMutation({
    mutationFn: async (data: PortfolioContent) => {
      return await apiRequest('PUT', '/api/content/portfolio', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/content/portfolio'] });
      toast({ title: 'Успешно сохранено!', description: 'Portfolio секция обновлена' });
    },
  });

  const updateAboutMutation = useMutation({
    mutationFn: async (data: AboutContent) => {
      return await apiRequest('PUT', '/api/content/about', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/content/about'] });
      toast({ title: 'Успешно сохранено!', description: 'About секция обновлена' });
    },
  });

  const updateContactMutation = useMutation({
    mutationFn: async (data: ContactContent) => {
      return await apiRequest('PUT', '/api/content/contact', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/content/contact'] });
      toast({ title: 'Успешно сохранено!', description: 'Contact секция обновлена' });
    },
  });

  const [introForm, setIntroForm] = useState<IntroContent | null>(null);
  const [heroForm, setHeroForm] = useState<HeroContent | null>(null);
  const [portfolioForm, setPortfolioForm] = useState<PortfolioContent | null>(null);
  const [aboutForm, setAboutForm] = useState<AboutContent | null>(null);
  const [contactForm, setContactForm] = useState<ContactContent | null>(null);

  if (!introForm && introContent) setIntroForm(introContent);
  if (!heroForm && heroContent) setHeroForm(heroContent);
  if (!portfolioForm && portfolioContent) setPortfolioForm(portfolioContent);
  if (!aboutForm && aboutContent) setAboutForm(aboutContent);
  if (!contactForm && contactContent) setContactForm(contactContent);

  const isLoading = introLoading || heroLoading || portfolioLoading || aboutLoading || contactLoading;

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-5xl mx-auto space-y-8">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-2" data-testid="text-admin-title">Админ-панель</h1>
            <p className="text-muted-foreground">Редактирование контента портфолио</p>
          </div>
          <Button
            variant="outline"
            onClick={handleLogout}
            data-testid="button-logout"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Выйти
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="intro" data-testid="tab-intro">Intro</TabsTrigger>
            <TabsTrigger value="hero" data-testid="tab-hero">Hero</TabsTrigger>
            <TabsTrigger value="portfolio" data-testid="tab-portfolio">Portfolio</TabsTrigger>
            <TabsTrigger value="about" data-testid="tab-about">About</TabsTrigger>
            <TabsTrigger value="contact" data-testid="tab-contact">Contact</TabsTrigger>
          </TabsList>

          <TabsContent value="intro" className="space-y-4">
            {introForm && (
              <Card>
                <CardHeader>
                  <CardTitle>Intro секция</CardTitle>
                  <CardDescription>Первая плашка при загрузке сайта</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="intro-name">Имя</Label>
                    <Input
                      id="intro-name"
                      value={introForm.name}
                      onChange={(e) => setIntroForm({ ...introForm, name: e.target.value })}
                      data-testid="input-intro-name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="intro-subtitle">Подзаголовок</Label>
                    <Input
                      id="intro-subtitle"
                      value={introForm.subtitle}
                      onChange={(e) => setIntroForm({ ...introForm, subtitle: e.target.value })}
                      data-testid="input-intro-subtitle"
                    />
                  </div>
                  <div>
                    <Label htmlFor="intro-buttonText">Текст кнопки</Label>
                    <Input
                      id="intro-buttonText"
                      value={introForm.buttonText}
                      onChange={(e) => setIntroForm({ ...introForm, buttonText: e.target.value })}
                      data-testid="input-intro-buttonText"
                    />
                  </div>
                  <Button
                    onClick={() => updateIntroMutation.mutate(introForm)}
                    disabled={updateIntroMutation.isPending}
                    data-testid="button-save-intro"
                  >
                    {updateIntroMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Сохранить'}
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="hero" className="space-y-4">
            {heroForm && (
              <Card>
                <CardHeader>
                  <CardTitle>Hero секция</CardTitle>
                  <CardDescription>Главная секция сайта</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="hero-badge">Бейдж</Label>
                    <Input
                      id="hero-badge"
                      value={heroForm.badge}
                      onChange={(e) => setHeroForm({ ...heroForm, badge: e.target.value })}
                      data-testid="input-hero-badge"
                    />
                  </div>
                  <div>
                    <Label htmlFor="hero-mainText">Основной текст</Label>
                    <Input
                      id="hero-mainText"
                      value={heroForm.mainText}
                      onChange={(e) => setHeroForm({ ...heroForm, mainText: e.target.value })}
                      data-testid="input-hero-mainText"
                    />
                  </div>
                  <div>
                    <Label htmlFor="hero-highlightText">Выделенный текст</Label>
                    <Input
                      id="hero-highlightText"
                      value={heroForm.highlightText}
                      onChange={(e) => setHeroForm({ ...heroForm, highlightText: e.target.value })}
                      data-testid="input-hero-highlightText"
                    />
                  </div>
                  <div>
                    <Label htmlFor="hero-subText">Текст после выделенного</Label>
                    <Input
                      id="hero-subText"
                      value={heroForm.subText}
                      onChange={(e) => setHeroForm({ ...heroForm, subText: e.target.value })}
                      data-testid="input-hero-subText"
                    />
                  </div>
                  <div>
                    <Label htmlFor="hero-tagline">Подзаголовок</Label>
                    <Textarea
                      id="hero-tagline"
                      value={heroForm.tagline}
                      onChange={(e) => setHeroForm({ ...heroForm, tagline: e.target.value })}
                      data-testid="input-hero-tagline"
                    />
                  </div>
                  <div>
                    <Label htmlFor="hero-ctaWorkButton">Кнопка "Работы"</Label>
                    <Input
                      id="hero-ctaWorkButton"
                      value={heroForm.ctaWorkButton}
                      onChange={(e) => setHeroForm({ ...heroForm, ctaWorkButton: e.target.value })}
                      data-testid="input-hero-ctaWorkButton"
                    />
                  </div>
                  <div>
                    <Label htmlFor="hero-ctaContactButton">Кнопка "Контакт"</Label>
                    <Input
                      id="hero-ctaContactButton"
                      value={heroForm.ctaContactButton}
                      onChange={(e) => setHeroForm({ ...heroForm, ctaContactButton: e.target.value })}
                      data-testid="input-hero-ctaContactButton"
                    />
                  </div>
                  <Button
                    onClick={() => updateHeroMutation.mutate(heroForm)}
                    disabled={updateHeroMutation.isPending}
                    data-testid="button-save-hero"
                  >
                    {updateHeroMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Сохранить'}
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="portfolio" className="space-y-4">
            {portfolioForm && (
              <>
                <Card>
                  <CardHeader>
                    <CardTitle>Portfolio секция</CardTitle>
                    <CardDescription>Настройки секции портфолио</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="portfolio-badge">Бейдж</Label>
                      <Input
                        id="portfolio-badge"
                        value={portfolioForm.sectionBadge}
                        onChange={(e) => setPortfolioForm({ ...portfolioForm, sectionBadge: e.target.value })}
                        data-testid="input-portfolio-badge"
                      />
                    </div>
                    <div>
                      <Label htmlFor="portfolio-title">Заголовок</Label>
                      <Input
                        id="portfolio-title"
                        value={portfolioForm.sectionTitle}
                        onChange={(e) => setPortfolioForm({ ...portfolioForm, sectionTitle: e.target.value })}
                        data-testid="input-portfolio-title"
                      />
                    </div>
                  </CardContent>
                </Card>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Проекты</h3>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const newProject: Project = {
                          id: Date.now().toString(),
                          title: 'Новый проект',
                          description: 'Описание проекта',
                          image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
                          tags: ['React'],
                          link: '#'
                        };
                        setPortfolioForm({
                          ...portfolioForm,
                          projects: [...portfolioForm.projects, newProject]
                        });
                      }}
                      data-testid="button-add-project"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Добавить проект
                    </Button>
                  </div>

                  {portfolioForm.projects.map((project, index) => (
                    <Card key={project.id}>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-base">Проект {index + 1}</CardTitle>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => {
                              setPortfolioForm({
                                ...portfolioForm,
                                projects: portfolioForm.projects.filter((p) => p.id !== project.id)
                              });
                            }}
                            data-testid={`button-delete-project-${index}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div>
                          <Label>Название</Label>
                          <Input
                            value={project.title}
                            onChange={(e) => {
                              const updated = [...portfolioForm.projects];
                              updated[index] = { ...project, title: e.target.value };
                              setPortfolioForm({ ...portfolioForm, projects: updated });
                            }}
                            data-testid={`input-project-title-${index}`}
                          />
                        </div>
                        <div>
                          <Label>Описание</Label>
                          <Textarea
                            value={project.description}
                            onChange={(e) => {
                              const updated = [...portfolioForm.projects];
                              updated[index] = { ...project, description: e.target.value };
                              setPortfolioForm({ ...portfolioForm, projects: updated });
                            }}
                            data-testid={`input-project-description-${index}`}
                          />
                        </div>
                        <div>
                          <Label>URL изображения</Label>
                          <div className="flex gap-2">
                            <Input
                              value={project.image}
                              onChange={(e) => {
                                const updated = [...portfolioForm.projects];
                                updated[index] = { ...project, image: e.target.value };
                                setPortfolioForm({ ...portfolioForm, projects: updated });
                              }}
                              data-testid={`input-project-image-${index}`}
                            />
                            <Button
                              type="button"
                              variant="outline"
                              size="icon"
                              onClick={() => {
                                const input = document.createElement('input');
                                input.type = 'file';
                                input.accept = 'image/*';
                                input.onchange = async (e) => {
                                  const file = (e.target as HTMLInputElement).files?.[0];
                                  if (file) {
                                    if (file.size > 5 * 1024 * 1024) {
                                      toast({ 
                                        title: 'Ошибка загрузки', 
                                        description: 'Размер файла не должен превышать 5 МБ',
                                        variant: 'destructive' 
                                      });
                                      return;
                                    }
                                    
                                    const formData = new FormData();
                                    formData.append('image', file);
                                    try {
                                      const response = await fetch('/api/upload', {
                                        method: 'POST',
                                        body: formData
                                      });
                                      
                                      if (!response.ok) {
                                        const error = await response.json();
                                        toast({ 
                                          title: 'Ошибка загрузки', 
                                          description: error.error || 'Не удалось загрузить изображение',
                                          variant: 'destructive' 
                                        });
                                        return;
                                      }
                                      
                                      const data = await response.json();
                                      if (data.url) {
                                        const updated = [...portfolioForm.projects];
                                        updated[index] = { ...project, image: data.url };
                                        setPortfolioForm({ ...portfolioForm, projects: updated });
                                        toast({ title: 'Изображение загружено!' });
                                      } else {
                                        toast({ 
                                          title: 'Ошибка загрузки', 
                                          description: 'URL изображения не получен',
                                          variant: 'destructive' 
                                        });
                                      }
                                    } catch (error) {
                                      toast({ 
                                        title: 'Ошибка загрузки', 
                                        description: 'Произошла ошибка при загрузке файла',
                                        variant: 'destructive' 
                                      });
                                    }
                                  }
                                };
                                input.click();
                              }}
                              data-testid={`button-upload-image-${index}`}
                            >
                              <Upload className="w-4 h-4" />
                            </Button>
                          </div>
                          {project.image && (
                            <img src={project.image} alt="Preview" className="mt-2 w-full h-32 object-cover rounded-md" />
                          )}
                        </div>
                        <div>
                          <Label>Теги (через запятую)</Label>
                          <Input
                            value={project.tags.join(', ')}
                            onChange={(e) => {
                              const updated = [...portfolioForm.projects];
                              updated[index] = { 
                                ...project, 
                                tags: e.target.value.split(',').map(t => t.trim()).filter(Boolean)
                              };
                              setPortfolioForm({ ...portfolioForm, projects: updated });
                            }}
                            data-testid={`input-project-tags-${index}`}
                          />
                        </div>
                        <div>
                          <Label>Ссылка</Label>
                          <Input
                            value={project.link || ''}
                            onChange={(e) => {
                              const updated = [...portfolioForm.projects];
                              updated[index] = { ...project, link: e.target.value };
                              setPortfolioForm({ ...portfolioForm, projects: updated });
                            }}
                            data-testid={`input-project-link-${index}`}
                          />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Button
                  onClick={() => updatePortfolioMutation.mutate(portfolioForm)}
                  disabled={updatePortfolioMutation.isPending}
                  data-testid="button-save-portfolio"
                >
                  {updatePortfolioMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Сохранить все проекты'}
                </Button>
              </>
            )}
          </TabsContent>

          <TabsContent value="about" className="space-y-4">
            {aboutForm && (
              <>
                <Card>
                  <CardHeader>
                    <CardTitle>About секция</CardTitle>
                    <CardDescription>Информация обо мне</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="about-badge">Бейдж</Label>
                      <Input
                        id="about-badge"
                        value={aboutForm.sectionBadge}
                        onChange={(e) => setAboutForm({ ...aboutForm, sectionBadge: e.target.value })}
                        data-testid="input-about-badge"
                      />
                    </div>
                    <div>
                      <Label htmlFor="about-title">Заголовок</Label>
                      <Input
                        id="about-title"
                        value={aboutForm.sectionTitle}
                        onChange={(e) => setAboutForm({ ...aboutForm, sectionTitle: e.target.value })}
                        data-testid="input-about-title"
                      />
                    </div>
                    <div>
                      <Label htmlFor="about-paragraph1">Первый параграф</Label>
                      <Textarea
                        id="about-paragraph1"
                        value={aboutForm.mainParagraph}
                        onChange={(e) => setAboutForm({ ...aboutForm, mainParagraph: e.target.value })}
                        data-testid="input-about-paragraph1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="about-paragraph2">Второй параграф</Label>
                      <Textarea
                        id="about-paragraph2"
                        value={aboutForm.secondParagraph}
                        onChange={(e) => setAboutForm({ ...aboutForm, secondParagraph: e.target.value })}
                        data-testid="input-about-paragraph2"
                      />
                    </div>
                    <div>
                      <Label>Вращающиеся фразы (одна на строку)</Label>
                      <Textarea
                        value={aboutForm.rotatingPhrases.join('\n')}
                        onChange={(e) => {
                          setAboutForm({ 
                            ...aboutForm, 
                            rotatingPhrases: e.target.value.split('\n').filter(Boolean)
                          });
                        }}
                        rows={5}
                        data-testid="input-about-phrases"
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Навыки</CardTitle>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const newSkill: Skill = {
                            id: Date.now().toString(),
                            icon: 'Star',
                            title: 'Новый навык',
                            description: 'Описание'
                          };
                          setAboutForm({
                            ...aboutForm,
                            skills: [...aboutForm.skills, newSkill]
                          });
                        }}
                        data-testid="button-add-skill"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Добавить навык
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {aboutForm.skills.map((skill, index) => (
                      <div key={skill.id} className="flex gap-3 items-start p-3 border rounded-lg">
                        <div className="flex-1 space-y-2">
                          <Input
                            placeholder="Иконка (Code, Zap, etc)"
                            value={skill.icon}
                            onChange={(e) => {
                              const updated = [...aboutForm.skills];
                              updated[index] = { ...skill, icon: e.target.value };
                              setAboutForm({ ...aboutForm, skills: updated });
                            }}
                            data-testid={`input-skill-icon-${index}`}
                          />
                          <Input
                            placeholder="Название"
                            value={skill.title}
                            onChange={(e) => {
                              const updated = [...aboutForm.skills];
                              updated[index] = { ...skill, title: e.target.value };
                              setAboutForm({ ...aboutForm, skills: updated });
                            }}
                            data-testid={`input-skill-title-${index}`}
                          />
                          <Input
                            placeholder="Описание"
                            value={skill.description}
                            onChange={(e) => {
                              const updated = [...aboutForm.skills];
                              updated[index] = { ...skill, description: e.target.value };
                              setAboutForm({ ...aboutForm, skills: updated });
                            }}
                            data-testid={`input-skill-description-${index}`}
                          />
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setAboutForm({
                              ...aboutForm,
                              skills: aboutForm.skills.filter((s) => s.id !== skill.id)
                            });
                          }}
                          data-testid={`button-delete-skill-${index}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Button
                  onClick={() => updateAboutMutation.mutate(aboutForm)}
                  disabled={updateAboutMutation.isPending}
                  data-testid="button-save-about"
                >
                  {updateAboutMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Сохранить'}
                </Button>
              </>
            )}
          </TabsContent>

          <TabsContent value="contact" className="space-y-4">
            {contactForm && (
              <>
                <Card>
                  <CardHeader>
                    <CardTitle>Contact секция</CardTitle>
                    <CardDescription>Контактная информация</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="contact-badge">Бейдж</Label>
                      <Input
                        id="contact-badge"
                        value={contactForm.sectionBadge}
                        onChange={(e) => setContactForm({ ...contactForm, sectionBadge: e.target.value })}
                        data-testid="input-contact-badge"
                      />
                    </div>
                    <div>
                      <Label htmlFor="contact-title">Заголовок</Label>
                      <Input
                        id="contact-title"
                        value={contactForm.sectionTitle}
                        onChange={(e) => setContactForm({ ...contactForm, sectionTitle: e.target.value })}
                        data-testid="input-contact-title"
                      />
                    </div>
                    <div>
                      <Label htmlFor="contact-subtitle">Подзаголовок</Label>
                      <Textarea
                        id="contact-subtitle"
                        value={contactForm.sectionSubtitle}
                        onChange={(e) => setContactForm({ ...contactForm, sectionSubtitle: e.target.value })}
                        data-testid="input-contact-subtitle"
                      />
                    </div>
                    <div>
                      <Label htmlFor="contact-cta-text">Текст кнопки</Label>
                      <Input
                        id="contact-cta-text"
                        value={contactForm.ctaButtonText}
                        onChange={(e) => setContactForm({ ...contactForm, ctaButtonText: e.target.value })}
                        data-testid="input-contact-cta-text"
                      />
                    </div>
                    <div>
                      <Label htmlFor="contact-cta-email">Email кнопки</Label>
                      <Input
                        id="contact-cta-email"
                        value={contactForm.ctaButtonEmail}
                        onChange={(e) => setContactForm({ ...contactForm, ctaButtonEmail: e.target.value })}
                        data-testid="input-contact-cta-email"
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>Контакты</CardTitle>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const newContact: ContactItem = {
                            id: Date.now().toString(),
                            icon: 'Mail',
                            label: 'Новый контакт',
                            value: 'value',
                            href: '#'
                          };
                          setContactForm({
                            ...contactForm,
                            contacts: [...contactForm.contacts, newContact]
                          });
                        }}
                        data-testid="button-add-contact"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Добавить контакт
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {contactForm.contacts.map((contact, index) => (
                      <div key={contact.id} className="flex gap-3 items-start p-3 border rounded-lg">
                        <div className="flex-1 space-y-2">
                          <Input
                            placeholder="Иконка (Mail, Send, etc)"
                            value={contact.icon}
                            onChange={(e) => {
                              const updated = [...contactForm.contacts];
                              updated[index] = { ...contact, icon: e.target.value as any };
                              setContactForm({ ...contactForm, contacts: updated });
                            }}
                            data-testid={`input-contact-icon-${index}`}
                          />
                          <Input
                            placeholder="Label"
                            value={contact.label}
                            onChange={(e) => {
                              const updated = [...contactForm.contacts];
                              updated[index] = { ...contact, label: e.target.value };
                              setContactForm({ ...contactForm, contacts: updated });
                            }}
                            data-testid={`input-contact-label-${index}`}
                          />
                          <Input
                            placeholder="Value"
                            value={contact.value}
                            onChange={(e) => {
                              const updated = [...contactForm.contacts];
                              updated[index] = { ...contact, value: e.target.value };
                              setContactForm({ ...contactForm, contacts: updated });
                            }}
                            data-testid={`input-contact-value-${index}`}
                          />
                          <Input
                            placeholder="Href"
                            value={contact.href}
                            onChange={(e) => {
                              const updated = [...contactForm.contacts];
                              updated[index] = { ...contact, href: e.target.value };
                              setContactForm({ ...contactForm, contacts: updated });
                            }}
                            data-testid={`input-contact-href-${index}`}
                          />
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setContactForm({
                              ...contactForm,
                              contacts: contactForm.contacts.filter((c) => c.id !== contact.id)
                            });
                          }}
                          data-testid={`button-delete-contact-${index}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Button
                  onClick={() => updateContactMutation.mutate(contactForm)}
                  disabled={updateContactMutation.isPending}
                  data-testid="button-save-contact"
                >
                  {updateContactMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Сохранить'}
                </Button>
              </>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
