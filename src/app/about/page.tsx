"use client"

import { motion } from "framer-motion"
import { Calendar, MapPin, Code, Palette, Zap, Users } from "lucide-react"

const skills = [
  { name: "React", level: 95 },
  { name: "Next.js", level: 90 },
  { name: "TypeScript", level: 88 },
  { name: "Tailwind CSS", level: 92 },
  { name: "Node.js", level: 85 },
  { name: "MongoDB", level: 80 },
]

const experience = [
  {
    title: "Senior Frontend Developer",
    company: "Tech Company Inc.",
    period: "2022 - Present",
    description: "Leading frontend development for multiple web applications, mentoring junior developers, and implementing modern React patterns."
  },
  {
    title: "Frontend Developer",
    company: "Digital Agency",
    period: "2020 - 2022",
    description: "Developed responsive websites and web applications for various clients using React, Vue.js, and modern CSS frameworks."
  },
  {
    title: "Junior Web Developer",
    company: "Startup Co.",
    period: "2019 - 2020",
    description: "Built landing pages and small web applications, learned modern development practices and agile methodologies."
  },
]

const values = [
  {
    icon: Code,
    title: "Clean Code",
    description: "I believe in writing maintainable, readable, and efficient code that stands the test of time."
  },
  {
    icon: Palette,
    title: "Design-Focused",
    description: "Creating beautiful user interfaces that provide exceptional user experiences is my passion."
  },
  {
    icon: Zap,
    title: "Performance",
    description: "Optimizing applications for speed and efficiency to deliver the best possible user experience."
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working effectively with teams, sharing knowledge, and contributing to a positive work environment."
  },
]

export default function About() {
  return (
    <div className="min-h-screen py-16">
      <div className="container">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-6 mb-16"
        >
          <h1 className="text-4xl md:text-6xl font-bold">About Me</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            I&apos;m a passionate frontend developer with over 4 years of experience creating digital experiences that users love.
          </p>
        </motion.section>

        {/* Personal Info */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16"
        >
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Get to Know Me</h2>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Hello! I&apos;m John, a frontend developer based in San Francisco. I discovered my passion for web development during college and have been creating digital experiences ever since.
              </p>
              <p>
                I specialize in building modern, responsive web applications using React, Next.js, and TypeScript. I&apos;m particularly interested in creating smooth animations, optimizing performance, and ensuring accessibility.
              </p>
              <p>
                When I&apos;m not coding, you can find me exploring new coffee shops, hiking in the Bay Area, or experimenting with new web technologies and design trends.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                San Francisco, CA
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                Available for new opportunities
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="relative w-full max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-lg blur-3xl"></div>
              <div className="relative bg-card border rounded-lg p-8 backdrop-blur-sm">
                <div className="w-full h-64 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center">
                  <div className="text-6xl">🚀</div>
                </div>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Skills */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-center mb-12">Skills & Technologies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="space-y-2"
              >
                <div className="flex justify-between">
                  <span className="font-medium">{skill.name}</span>
                  <span className="text-sm text-muted-foreground">{skill.level}%</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-primary h-2 rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Experience */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-center mb-12">Experience</h2>
          <div className="space-y-8">
            {experience.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="border-l-2 border-primary pl-6 relative"
              >
                <div className="absolute w-4 h-4 bg-primary rounded-full -left-2 top-0"></div>
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold">{exp.title}</h3>
                  <p className="text-primary font-medium">{exp.company}</p>
                  <p className="text-sm text-muted-foreground">{exp.period}</p>
                  <p className="text-muted-foreground">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Values */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-center mb-12">What I Value</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center space-y-4 p-6 rounded-lg border bg-card hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto">
                  <value.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  )
}
