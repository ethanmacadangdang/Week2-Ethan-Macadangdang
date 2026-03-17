import { Github, Linkedin, Mail, MapPin } from "lucide-react";

import { ThemeToggle } from "@/components/theme-toggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const skills = [
  "Next.js 15",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "shadcn/ui",
  "Vercel Deployment",
  "REST API Integration",
  "Git & GitHub",
  "UI/UX Prototyping",
  "AI-Assisted Development",
];

const experience = [
  {
    role: "Employability Advantage Internship",
    org: "10 Week Course Internship",
    period: "Ongoing",
    details:
      "Participating in a structured 10 week internship course focused on improving professional readiness, communication, collaboration, and practical technology skills relevant to software and AI-related work.",
  },
];

const projects = [
  {
    title: "MCP Server Connection",
    description:
      "Ongoing project focused on connecting and working with MCP server functionality to support modern AI-assisted development workflows and integrations.",
    stack: ["MCP", "AI Integration", "Web Development"],
  },
  {
    title: "CV CRUD Full Stack",
    description:
      "Ongoing full stack CRUD project centered on creating, updating, managing, and presenting CV data through a modern web application interface.",
    stack: ["Full Stack", "CRUD", "Next.js"],
  },
];

const education = [
  {
    title: "BS in Information Technology - AI Track",
    subtitle: "St. Paul University Philippines • 3rd Year Student",
  },
  {
    title: "Relevant Coursework",
    subtitle: "Artificial Intelligence, Web Development, Human-Computer Interaction, Database Systems, Software Engineering",
  },
  {
    title: "Certifications",
    subtitle: "Currently building academic and project-based experience in AI-assisted development, frontend engineering, and deployment workflows",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto max-w-5xl px-6 py-10 md:px-8 md:py-14">
        <div className="mb-8 flex items-start justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Professional CV Website</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight md:text-4xl">
              Prince Ethan Macadangdang
            </h1>
            <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4" />
              Tuguegarao City, Philippines
            </p>
          </div>
          <ThemeToggle />
        </div>

        <Card className="mb-6">
          <CardContent className="grid gap-6 pt-6 md:grid-cols-[180px_1fr] md:items-center">
            <Avatar className="size-40 border">
              <AvatarImage src="/headshot.svg" alt="Professional headshot" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-2xl font-semibold">Profile & Career Summary</h2>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                I am Prince Ethan Macadangdang, a 3rd year student at St. Paul University Philippines pursuing the AI track. My interests focus on artificial intelligence, modern frontend engineering, and AI-assisted interface development. I enjoy creating responsive, user-centered web applications that combine clean design, practical functionality, and reliable deployment practices.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button asChild>
                  <a href="mailto:princemacadangdang@spup.edu.ph">
                    <Mail className="mr-2 h-4 w-4" />
                    princemacadangdang@spup.edu.ph
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="https://github.com/dashboard" target="_blank" rel="noreferrer">
                    <Github className="mr-2 h-4 w-4" />
                    GitHub
                  </a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noreferrer">
                    <Linkedin className="mr-2 h-4 w-4" />
                    LinkedIn
                  </a>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Skills & Technical Competencies</CardTitle>
              <CardDescription>Tools and technologies used in academic and practical projects.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge key={skill} variant="secondary">
                  {skill}
                </Badge>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Education</CardTitle>
              <CardDescription>Academic background, courses, and certifications.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {education.map((item) => (
                <div key={item.title}>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-muted-foreground">{item.subtitle}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Experience</CardTitle>
            <CardDescription>
              Current internship and practical learning experience.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            {experience.map((item, index) => (
              <div key={item.role}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold">{item.role}</h3>
                  <span className="text-xs text-muted-foreground">{item.period}</span>
                </div>
                <p className="text-sm text-muted-foreground">{item.org}</p>
                <p className="mt-2 text-sm leading-6">{item.details}</p>
                {index < experience.length - 1 ? <Separator className="mt-5" /> : null}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Projects & Portfolio</CardTitle>
            <CardDescription>Selected projects from university, personal, and future-focused work.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            {projects.map((project) => (
              <div key={project.title} className="rounded-lg border p-4">
                <h3 className="font-semibold">{project.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{project.description}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.stack.map((tag) => (
                    <Badge key={tag} variant="outline">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <footer className="mt-8 text-center text-sm text-muted-foreground">
          Built with Next.js 15, shadcn-style UI components, and AI-assisted v0.dev-inspired workflow.
        </footer>
      </div>
    </main>
  );
}
