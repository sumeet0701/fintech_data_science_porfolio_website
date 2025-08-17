import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react"

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-hero-bg text-white py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4 primary-gradient bg-clip-text text-transparent">
              AI Finance Portfolio
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Transforming financial technology through intelligent AI/ML solutions 
              and quantitative expertise.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <div className="space-y-2">
              {[
                { label: "About", href: "#about" },
                { label: "Projects", href: "#projects" },
                { label: "Resume", href: "#resume" },
                { label: "Contact", href: "#contact" }
              ].map((link) => (
                <button
                  key={link.label}
                  onClick={() => {
                    const element = document.querySelector(link.href)
                    element?.scrollIntoView({ behavior: "smooth" })
                  }}
                  className="block text-gray-300 hover:text-accent smooth-transition"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Let's Connect</h4>
            <div className="flex justify-center md:justify-start gap-4 mb-4">
              <Button variant="ghost" size="icon" className="text-gray-300 hover:text-accent hover:bg-white/10">
                <Github className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-gray-300 hover:text-accent hover:bg-white/10">
                <Linkedin className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-gray-300 hover:text-accent hover:bg-white/10">
                <Mail className="h-5 w-5" />
              </Button>
            </div>
            <p className="text-gray-300 text-sm">
              Available for full-time opportunities in AI/ML and fintech.
            </p>
          </div>
        </div>

        <hr className="border-gray-700 my-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-300 text-sm">
            © 2024 AI Finance Portfolio. Built with React, TypeScript & Tailwind CSS.
          </p>
          
          <Button 
            variant="ghost" 
            size="sm"
            onClick={scrollToTop}
            className="text-gray-300 hover:text-accent"
          >
            <ArrowUp className="mr-2 h-4 w-4" />
            Back to Top
          </Button>
        </div>
      </div>
    </footer>
  )
}