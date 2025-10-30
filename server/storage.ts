import { 
  type User, 
  type InsertUser,
  type HeroContent,
  type IntroContent,
  type PortfolioContent,
  type AboutContent,
  type ContactContent,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getIntroContent(): Promise<IntroContent>;
  updateIntroContent(content: IntroContent): Promise<IntroContent>;
  
  getHeroContent(): Promise<HeroContent>;
  updateHeroContent(content: HeroContent): Promise<HeroContent>;
  
  getPortfolioContent(): Promise<PortfolioContent>;
  updatePortfolioContent(content: PortfolioContent): Promise<PortfolioContent>;
  
  getAboutContent(): Promise<AboutContent>;
  updateAboutContent(content: AboutContent): Promise<AboutContent>;
  
  getContactContent(): Promise<ContactContent>;
  updateContactContent(content: ContactContent): Promise<ContactContent>;
}

const defaultIntroContent: IntroContent = {
  id: "intro",
  name: "Andrey Ryzhov",
  subtitle: "Создаю веб-приложения, которые удивляют и вдохновляют ✨",
  buttonText: "Погнали! 🚀",
};

const defaultHeroContent: HeroContent = {
  id: "hero",
  badge: "👋 Привет, я Андрей!",
  mainText: "Создаю",
  highlightText: "крутые штуки",
  subText: "для веба",
  tagline: "Фронтенд разработчик, который превращает идеи в интерактивные веб-приложения",
  ctaWorkButton: "Посмотреть работы ✨",
  ctaContactButton: "Написать мне",
};

const defaultPortfolioContent: PortfolioContent = {
  id: "portfolio",
  sectionBadge: "Примеры работ",
  sectionTitle: "Проекты, которыми я горжусь",
  projects: [
    {
      id: "1",
      title: "Сайт франшизы",
      description: "Корпоративный стиль, подробная информация о компании, форма обратной связи",
      image: "/attached_assets/generated_images/Task_management_web_app_deee2a27.png",
      tags: ["React", "TypeScript", "Tailwind"],
      link: "#"
    },
    {
      id: "2",
      title: "Студия маникюра",
      description: "Минималистичный дизайн, галерея работ, онлайн-запись",
      image: "/attached_assets/generated_images/E-commerce_website_interface_c582712d.png",
      tags: ["React", "GSAP", "CSS"],
      link: "#"
    },
    {
      id: "3",
      title: "Недвижимость",
      description: "Портал недвижимости с каталогом объектов и онлайн-показами",
      image: "/attached_assets/generated_images/Real_estate_listing_platform_f2ed8e91.png",
      tags: ["React", "Maps API", "WebRTC"],
      link: "#"
    },
    {
      id: "4",
      title: "Аналитика соцсетей",
      description: "Дашборд для анализа активности и роста аудитории",
      image: "/attached_assets/generated_images/Social_media_analytics_dashboard_e3745270.png",
      tags: ["React", "Charts", "API"],
      link: "#"
    }
  ]
};

const defaultAboutContent: AboutContent = {
  id: "about",
  sectionBadge: "Обо мне",
  sectionTitle: "Создаю с душой",
  mainParagraph: "Я верю, что хороший код — это не только про технологии, но и про людей. Создаю интерфейсы, которые решают реальные задачи бизнеса.",
  secondParagraph: "После запуска проекта я допиливаю сайт с точки зрения маркетинга: метрики, A/B тесты, оптимизация конверсии. Потому что круто работающий код должен приносить результат.",
  rotatingPhrases: [
    "Быстро, красиво, эффективно",
    "Фокус на результат бизнеса",
    "Конверсия и продажи"
  ],
  skills: [
    {
      id: "1",
      icon: "Code",
      title: "Чистый код",
      description: "Пишу понятный и поддерживаемый код"
    },
    {
      id: "2",
      icon: "Zap",
      title: "Скорость",
      description: "Оптимизирую производительность"
    },
    {
      id: "3",
      icon: "TrendingUp",
      title: "Маркетинг",
      description: "Думаю о конверсии и метриках"
    },
    {
      id: "4",
      icon: "Target",
      title: "Результат",
      description: "Фокус на бизнес-целях"
    }
  ]
};

const defaultContactContent: ContactContent = {
  id: "contact",
  sectionBadge: "📬 Связаться",
  sectionTitle: "Давайте создадим что-то крутое вместе!",
  sectionSubtitle: "Всегда открыт к интересным проектам и новым знакомствам ✨",
  contacts: [
    {
      id: "1",
      icon: "Mail",
      label: "Email",
      value: "a.rizhov2020@gmail.com",
      href: "mailto:a.rizhov2020@gmail.com"
    },
    {
      id: "2",
      icon: "Send",
      label: "Telegram",
      value: "@mmm_horosho",
      href: "https://t.me/mmm_horosho"
    }
  ],
  ctaButtonText: "Написать мне",
  ctaButtonEmail: "a.rizhov2020@gmail.com"
};

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private introContent: IntroContent;
  private heroContent: HeroContent;
  private portfolioContent: PortfolioContent;
  private aboutContent: AboutContent;
  private contactContent: ContactContent;

  constructor() {
    this.users = new Map();
    this.introContent = defaultIntroContent;
    this.heroContent = defaultHeroContent;
    this.portfolioContent = defaultPortfolioContent;
    this.aboutContent = defaultAboutContent;
    this.contactContent = defaultContactContent;
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getIntroContent(): Promise<IntroContent> {
    return this.introContent;
  }

  async updateIntroContent(content: IntroContent): Promise<IntroContent> {
    this.introContent = content;
    return this.introContent;
  }

  async getHeroContent(): Promise<HeroContent> {
    return this.heroContent;
  }

  async updateHeroContent(content: HeroContent): Promise<HeroContent> {
    this.heroContent = content;
    return this.heroContent;
  }

  async getPortfolioContent(): Promise<PortfolioContent> {
    return this.portfolioContent;
  }

  async updatePortfolioContent(content: PortfolioContent): Promise<PortfolioContent> {
    this.portfolioContent = content;
    return this.portfolioContent;
  }

  async getAboutContent(): Promise<AboutContent> {
    return this.aboutContent;
  }

  async updateAboutContent(content: AboutContent): Promise<AboutContent> {
    this.aboutContent = content;
    return this.aboutContent;
  }

  async getContactContent(): Promise<ContactContent> {
    return this.contactContent;
  }

  async updateContactContent(content: ContactContent): Promise<ContactContent> {
    this.contactContent = content;
    return this.contactContent;
  }
}

export const storage = new MemStorage();
