'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@/components/ui/navigation-menu';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import {
  Mail,
  GitBranch,
  Linkedin,
  ExternalLink,
  Code,
  Briefcase,
  User,
  Menu,
  Dumbbell,
  Activity,
  TrendingUp,
} from 'lucide-react';

export default function Home() {
  return (
    <div className='min-h-screen bg-background'>
      {/* Navigation */}
      <div className='sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60'>
        <div className='container mx-auto flex h-16 items-center justify-between px-4'>
          <div className='font-semibold text-lg'>Tymee Kong</div>

          {/* Desktop Navigation */}
          <NavigationMenu
            viewport={false}
            className='hidden md:flex max-w-none'
          >
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink href='#about' className='text-sm'>
                  About
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink href='#skills' className='text-sm'>
                  Skills
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink href='#projects' className='text-sm'>
                  Projects
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink href='#contact' className='text-sm'>
                  Contact
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Mobile Navigation */}
          <Sheet>
            <SheetTrigger asChild className='md:hidden'>
              <Button variant='ghost' size='icon'>
                <Menu className='size-6' />
                <span className='sr-only'>Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side='right' className='w-[300px] sm:w-[400px]'>
              <SheetHeader className='border-b pb-4'>
                <SheetTitle className='text-2xl font-bold'>
                  Navigation
                </SheetTitle>
              </SheetHeader>
              <nav className='flex flex-col gap-2 mt-6'>
                <SheetClose asChild>
                  <a
                    href='#about'
                    className='flex items-center gap-3 rounded-lg px-4 py-3 text-base font-medium transition-colors hover:bg-accent hover:text-accent-foreground'
                  >
                    <User className='size-5 text-primary' />
                    About
                  </a>
                </SheetClose>
                <SheetClose asChild>
                  <a
                    href='#skills'
                    className='flex items-center gap-3 rounded-lg px-4 py-3 text-base font-medium transition-colors hover:bg-accent hover:text-accent-foreground'
                  >
                    <Code className='size-5 text-primary' />
                    Skills
                  </a>
                </SheetClose>
                <SheetClose asChild>
                  <a
                    href='#projects'
                    className='flex items-center gap-3 rounded-lg px-4 py-3 text-base font-medium transition-colors hover:bg-accent hover:text-accent-foreground'
                  >
                    <Briefcase className='size-5 text-primary' />
                    Projects
                  </a>
                </SheetClose>
                <SheetClose asChild>
                  <a
                    href='#contact'
                    className='flex items-center gap-3 rounded-lg px-4 py-3 text-base font-medium transition-colors hover:bg-accent hover:text-accent-foreground'
                  >
                    <Mail className='size-5 text-primary' />
                    Contact
                  </a>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>

      {/* Hero Section */}
      <section className='container mx-auto px-4 py-16 sm:py-24 md:py-32'>
        <div className='mx-auto max-w-5xl'>
          <div className='flex flex-col items-center gap-8 sm:gap-12 md:flex-row md:items-center md:gap-16'>
            {/* Profile Picture */}
            <div className='shrink-0'>
              <div className='relative size-48 sm:size-64 md:size-80'>
                <div className='absolute inset-0 rounded-full bg-gradient-to-br from-primary/20 to-primary/5 blur-2xl' />
                <div className='relative size-48 overflow-hidden rounded-full border-4 border-border shadow-2xl sm:size-64 md:size-80'>
                  <Image
                    src='/IMG_0492.jpeg'
                    alt='Tymee Kong'
                    fill
                    className='object-cover'
                    priority
                    sizes='(max-width: 640px) 192px, (max-width: 768px) 256px, 320px'
                  />
                </div>
              </div>
            </div>

            {/* Hero Content */}
            <div className='flex-1 text-center md:text-left'>
              <h1 className='text-3xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl'>
                Hi, I'm{' '}
                <span className='bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent'>
                  Tymee Kong
                </span>
              </h1>
              <p className='mt-4 text-base leading-7 text-muted-foreground sm:mt-6 sm:text-lg sm:leading-8 md:text-xl'>
                I’m a full-stack developer with experience in React and Next.js
                who loves building both frontend and backend applications. I’m
                passionate about programming, and I enjoy tackling challenges
                and solving problems through thoughtful, clean, and creative
                solutions.
              </p>
              <div className='mt-8 flex flex-col items-stretch gap-3 sm:mt-10 sm:flex-row sm:items-center sm:justify-center md:justify-start'>
                <Button size='lg' className='w-full sm:w-auto' asChild>
                  <a href='#contact'>Get in Touch</a>
                </Button>
                <Button
                  size='lg'
                  variant='outline'
                  className='w-full sm:w-auto'
                  asChild
                >
                  <a href='#projects'>View My Work</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Separator />

      {/* About Section */}
      <section id='about' className='container mx-auto px-4 py-16 sm:py-24'>
        <div className='mx-auto max-w-5xl'>
          <div className='flex items-center gap-3 mb-6 sm:mb-8'>
            <User className='size-5 sm:size-6 text-primary' />
            <h2 className='text-2xl sm:text-3xl font-bold'>About Me</h2>
          </div>
          <div className='grid gap-4 sm:gap-6 md:grid-cols-2'>
            <Card className='flex flex-col'>
              <CardHeader>
                <div className='flex items-center gap-3'>
                  <Code className='size-5 text-primary' />
                  <CardTitle>Development</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className='text-sm sm:text-base text-muted-foreground leading-7'>
                  I'm a full-stack developer who thrives on transforming complex
                  challenges into elegant, scalable solutions. My approach
                  combines deep technical expertise in React, Next.js, and
                  modern web technologies with a user-centric mindset—I believe
                  the best code is not just functional, but intuitive,
                  maintainable, and built with the end user in mind. Whether
                  architecting robust backend systems or crafting polished
                  frontend experiences, I focus on writing clean,
                  well-documented code that stands the test of time and makes
                  life easier for both users and fellow developers.
                </p>
              </CardContent>
            </Card>
            <Card className='flex flex-col'>
              <CardHeader>
                <div className='flex items-center gap-3'>
                  <div className='flex items-center gap-2'>
                    <Dumbbell className='size-5 text-primary' />
                    <Activity className='size-4 text-primary/70' />
                  </div>
                  <CardTitle>Powerlifting & Coaching</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <div className='space-y-4'>
                  <p className='text-sm sm:text-base text-muted-foreground leading-7'>
                    When I'm not at my keyboard, you'll find me in the gym
                    chasing PRs on the big three: squat, bench, and deadlift.
                    Powerlifting isn't just a hobby for me—it's a discipline
                    that mirrors software development: both require patience,
                    systematic progression, and attention to detail.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Separator />

      {/* Skills Section */}
      <section id='skills' className='container mx-auto px-4 py-16 sm:py-24'>
        <div className='mx-auto max-w-3xl'>
          <div className='flex items-center gap-3 mb-6 sm:mb-8'>
            <Code className='size-5 sm:size-6 text-primary' />
            <h2 className='text-2xl sm:text-3xl font-bold'>
              Skills & Technologies
            </h2>
          </div>
          <div className='space-y-6'>
            <Card>
              <CardHeader>
                <CardTitle>Frontend</CardTitle>
                <CardDescription>
                  Modern frontend frameworks and libraries
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className='flex flex-wrap gap-2'>
                  <Badge>React</Badge>
                  <Badge>Next.js</Badge>
                  <Badge>TypeScript</Badge>
                  <Badge>Tailwind CSS</Badge>
                  <Badge>shadcn/ui</Badge>
                  <Badge variant='outline'>HTML/CSS</Badge>
                  <Badge variant='outline'>JavaScript</Badge>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Backend</CardTitle>
                <CardDescription>
                  Server-side technologies and databases
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className='flex flex-wrap gap-2'>
                  <Badge variant='secondary'>Node.js</Badge>
                  <Badge variant='secondary'>Python</Badge>
                  <Badge variant='secondary'>PostgreSQL</Badge>
                  <Badge variant='secondary'>MongoDB</Badge>
                  <Badge variant='outline'>REST APIs</Badge>
                  <Badge variant='outline'>GraphQL</Badge>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Tools & Others</CardTitle>
                <CardDescription>
                  Development tools and practices
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className='flex flex-wrap gap-2'>
                  <Badge variant='outline'>Git</Badge>
                  <Badge variant='outline'>Docker</Badge>
                  <Badge variant='outline'>CI/CD</Badge>
                  <Badge variant='outline'>AWS</Badge>
                  <Badge variant='outline'>Figma</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Separator />

      {/* Projects Section */}
      <section id='projects' className='container mx-auto px-4 py-16 sm:py-24'>
        <div className='mx-auto max-w-2xl'>
          <div className='flex items-center gap-3 mb-6 sm:mb-8'>
            <Briefcase className='size-5 sm:size-6 text-primary' />
            <h2 className='text-2xl sm:text-3xl font-bold'>Featured Project</h2>
          </div>
          <Card className='flex flex-col w-full'>
            <CardHeader>
              <CardTitle>PR Tracker</CardTitle>
              <CardDescription>
                A simple app to track your powerlifting progress. Built with
                React and TypeScript.
              </CardDescription>
            </CardHeader>
            <CardContent className='flex-1'>
              <div className='flex flex-wrap gap-2 mb-4'>
                <Badge variant='outline' className='text-xs'>
                  React
                </Badge>
                <Badge variant='outline' className='text-xs'>
                  TypeScript
                </Badge>
                <Badge variant='outline' className='text-xs'>
                  Next.js
                </Badge>
              </div>
            </CardContent>
            <div className='px-6 pb-6 flex flex-col md:flex-row gap-2'>
              <Button
                variant='outline'
                size='sm'
                className=' md:w-auto'
                asChild
              >
                <a
                  href='https://prtracker.org'
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  View Project <ExternalLink className='ml-2 size-4' />
                </a>
              </Button>
              <Button
                variant='outline'
                size='sm'
                className=' md:w-auto'
                asChild
              >
                <a
                  href='https://github.com/TymeeK/powerlifting-saas'
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  <GitBranch className='mr-2 size-4' />
                  GitHub <ExternalLink className='ml-2 size-4' />
                </a>
              </Button>
            </div>
          </Card>
        </div>
      </section>

      <Separator />

      {/* Contact Section */}
      <section id='contact' className='container mx-auto px-4 py-16 sm:py-24'>
        <div className='mx-auto max-w-2xl text-center'>
          <h2 className='text-2xl sm:text-3xl font-bold mb-4'>Get In Touch</h2>
          <p className='text-sm sm:text-base text-muted-foreground mb-6 sm:mb-8 px-4'>
            I'm always open to discussing new projects, creative ideas, or
            opportunities to be part of your visions. Feel free to reach out!
          </p>
          <div className='flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 px-4'>
            <Button
              variant='outline'
              size='lg'
              className='w-full sm:w-auto'
              asChild
            >
              <a href='mailto:tymeekong562@gmail.com'>
                <Mail className='mr-2 size-5' />
                Email me
              </a>
            </Button>
            <Button
              variant='outline'
              size='lg'
              className='w-full sm:w-auto'
              asChild
            >
              <a
                href='https://github.com/TymeeK'
                target='_blank'
                rel='noopener noreferrer'
              >
                <GitBranch className='mr-2 size-5' />
                GitHub
              </a>
            </Button>
            <Button
              variant='outline'
              size='lg'
              className='w-full sm:w-auto'
              asChild
            >
              <a
                href='https://www.linkedin.com/in/tymee-kong/'
                target='_blank'
                rel='noopener noreferrer'
              >
                <Linkedin className='mr-2 size-5' />
                LinkedIn
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className='border-t py-8'>
        <div className='container mx-auto px-4'>
          <p className='text-center text-sm text-muted-foreground'>
            © {new Date().getFullYear()} Tymee Kong. Built with Next.js and
            shadcn/ui.
          </p>
        </div>
      </footer>
    </div>
  );
}
