"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUp, Github, Linkedin, Mail, Twitter } from "lucide-react";

import { Button } from "@/components/ui/button";

const EMAIL = "tranthanhlam992@gmail.com";

const footerNavigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Portfolio", href: "/portfolio" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

const socialLinks = [
  { name: "GitHub", icon: Github, href: "https://github.com" },
  { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com" },
  { name: "Twitter", icon: Twitter, href: "https://twitter.com" },
  { name: "Email", icon: Mail, href: `mailto:${EMAIL}` },
];

const linkStyles =
  "text-muted-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08 },
  },
};

const column = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t bg-background">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      <div className="container py-12 md:py-16">
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12"
        >
          {/* Brand */}
          <motion.div variants={column} className="space-y-4">
            <Link
              href="/"
              className="inline-block text-2xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-sm"
            >
              Portfolio
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              Frontend Developer passionate about creating beautiful and
              functional web experiences.
            </p>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75 animate-ping" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500" />
              </span>
              <span className="text-sm font-medium text-green-600 dark:text-green-400">
                Available for new projects
              </span>
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div variants={column} className="space-y-4">
            <h3 className="text-sm font-semibold">Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              {footerNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`group inline-flex items-center ${linkStyles}`}
                  >
                    <span className="h-px w-0 bg-primary transition-all duration-300 group-hover:w-3 group-hover:mr-1.5" />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={column} className="space-y-4">
            <h3 className="text-sm font-semibold">Contact</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/contact" className={linkStyles}>
                  Get in Touch
                </Link>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className={`break-all ${linkStyles}`}>
                  {EMAIL}
                </a>
              </li>
            </ul>
            <Button asChild size="sm" variant="outline" className="group">
              <Link href="/contact">
                Start a project
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </motion.div>

          {/* Social */}
          <motion.div variants={column} className="space-y-4">
            <h3 className="text-sm font-semibold">Follow Me</h3>
            <p className="text-sm text-muted-foreground">
              Let&apos;s connect and build something great together.
            </p>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  {...(social.href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border bg-card text-muted-foreground transition-all hover:scale-110 hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t flex flex-col-reverse items-center gap-4 sm:flex-row sm:justify-between">
          <p className="text-sm text-muted-foreground text-center sm:text-left">
            &copy; {year} Lam. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-muted-foreground sm:inline">
              Built with Next.js &amp; Tailwind CSS
            </span>
            <Button
              onClick={scrollToTop}
              variant="ghost"
              size="sm"
              className="group text-muted-foreground hover:text-primary"
            >
              Back to top
              <ArrowUp className="ml-2 h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}
