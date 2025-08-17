import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Download, Award, GraduationCap, Briefcase, FileText } from "lucide-react"

const education = [
  {
    degree: "Master of Science in Data Science",
    school: "University of Technology",
    period: "2022 - 2024",
    details: "Specialized in Machine Learning and Financial Analytics"
  },
  {
    degree: "Bachelor of Science in Computer Science",
    school: "State University",
    period: "2018 - 2022",
    details: "Minor in Mathematics, Magna Cum Laude"
  }
]

const experience = [
  {
    role: "ML Engineer Intern",
    company: "FinTech Innovations Ltd",
    period: "2023 - Present",
    achievements: [
      "Built credit risk model reducing default rates by 23%",
      "Implemented real-time fraud detection saving $2M annually",
      "Developed automated reporting system for regulatory compliance"
    ]
  },
  {
    role: "Data Science Research Assistant",
    company: "University Research Lab",
    period: "2022 - 2023",
    achievements: [
      "Published research on AI applications in financial risk management",
      "Developed novel algorithms for portfolio optimization",
      "Mentored 5+ undergraduate students in data science projects"
    ]
  }
]

const certifications = [
  "CFA Level 1 Candidate (Exam: December 2025)",
  "AWS Certified Machine Learning - Specialty",
  "Google Data Analytics Professional Certificate",
  "FRM Part 1 (Financial Risk Manager)"
]

export function ResumeSection() {
  return (
    <section id="resume" className="py-20 bg-section-bg">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Resume</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            A comprehensive overview of my educational background, professional experience, 
            and certifications in AI/ML and finance.
          </p>
          <Button size="lg" className="primary-gradient">
            <Download className="mr-2 h-5 w-5" />
            Download Full Resume (PDF)
          </Button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Education */}
          <Card className="elegant-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <GraduationCap className="h-6 w-6 text-primary" />
                Education
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="border-l-4 border-primary pl-4">
                  <h3 className="font-semibold text-lg">{edu.degree}</h3>
                  <p className="text-primary font-medium">{edu.school}</p>
                  <p className="text-muted-foreground text-sm mb-2">{edu.period}</p>
                  <p className="text-sm">{edu.details}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Experience */}
          <Card className="elegant-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Briefcase className="h-6 w-6 text-primary" />
                Experience
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {experience.map((exp, index) => (
                <div key={index} className="border-l-4 border-accent pl-4">
                  <h3 className="font-semibold text-lg">{exp.role}</h3>
                  <p className="text-accent font-medium">{exp.company}</p>
                  <p className="text-muted-foreground text-sm mb-3">{exp.period}</p>
                  <ul className="text-sm space-y-1">
                    {exp.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-accent mt-1">•</span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Certifications */}
          <Card className="elegant-shadow lg:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <Award className="h-6 w-6 text-primary" />
                Certifications & Achievements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-4">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-primary/5">
                    <FileText className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-sm">{cert}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Key Skills Summary */}
        <Card className="elegant-shadow mt-8">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Core Competencies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <h3 className="font-semibold text-lg mb-3 text-primary">Technical Skills</h3>
                <div className="flex flex-wrap gap-2 justify-center">
                  {["Python", "R", "SQL", "TensorFlow", "PyTorch", "Scikit-learn"].map((skill) => (
                    <Badge key={skill} variant="secondary">{skill}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-3 text-primary">Finance Knowledge</h3>
                <div className="flex flex-wrap gap-2 justify-center">
                  {["Risk Management", "Portfolio Theory", "Derivatives", "Fixed Income"].map((skill) => (
                    <Badge key={skill} variant="secondary">{skill}</Badge>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-3 text-primary">Soft Skills</h3>
                <div className="flex flex-wrap gap-2 justify-center">
                  {["Leadership", "Communication", "Problem Solving", "Team Work"].map((skill) => (
                    <Badge key={skill} variant="secondary">{skill}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}