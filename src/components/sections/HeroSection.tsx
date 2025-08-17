import { Button } from "@/components/ui/button"
import { ArrowDown, Download, Github, Linkedin, Mail } from "lucide-react"
import heroBg from "@/assets/hero-bg.jpg"

export function HeroSection() {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroBg} 
          alt="Hero Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient opacity-80" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <div className="space-y-6 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            AI Engineer &{" "}
            <span className="accent-gradient bg-clip-text text-transparent">
              Data Scientist
            </span>
          </h1>
          
          <h2 className="text-xl md:text-2xl text-gray-200 font-light">
            Fintech Expertise • CFA Level 1 Candidate • Machine Learning Specialist
          </h2>
          
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Transforming financial data into intelligent solutions through advanced AI/ML techniques, 
            with deep expertise in risk management and quantitative finance.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Button 
              size="lg"
              onClick={() => scrollToSection('#projects')}
              className="primary-gradient hover:glow-shadow smooth-transition transform hover:scale-105 text-lg px-8 py-6"
            >
              Explore My Projects
            </Button>
            
            <Button 
              variant="outline"
              size="lg"
              onClick={() => scrollToSection('#contact')}
              className="border-white/30 text-white hover:bg-white/10 hover:border-white smooth-transition text-lg px-8 py-6"
            >
              <Mail className="mr-2 h-5 w-5" />
              Get In Touch
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 pt-8">
            <Button variant="ghost" size="icon" className="text-white hover:text-accent hover:bg-white/10 smooth-transition">
              <Github className="h-6 w-6" />
            </Button>
            <Button variant="ghost" size="icon" className="text-white hover:text-accent hover:bg-white/10 smooth-transition">
              <Linkedin className="h-6 w-6" />
            </Button>
            <Button variant="ghost" size="icon" className="text-white hover:text-accent hover:bg-white/10 smooth-transition">
              <Download className="h-6 w-6" />
            </Button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => scrollToSection('#about')}
            className="text-white hover:text-accent"
          >
            <ArrowDown className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </section>
  )
}