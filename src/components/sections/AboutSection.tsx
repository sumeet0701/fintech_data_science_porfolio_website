import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, TrendingUp, Award, Code } from "lucide-react"
import profileImage from "@/assets/profile-placeholder.jpg"

const skills = {
  "Machine Learning": ["Python", "TensorFlow", "Scikit-learn", "XGBoost", "PyTorch"],
  "Finance & Analytics": ["Financial Modeling", "Risk Management", "Quantitative Analysis", "Bloomberg Terminal"],
  "Data Science": ["Pandas", "NumPy", "SQL", "R", "Tableau", "Power BI"],
  "Development": ["React", "TypeScript", "Flask", "FastAPI", "Docker", "Git"]
}

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-section-bg">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">About Me</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Bridging the gap between cutting-edge AI technology and traditional finance 
            to create innovative solutions for the modern financial landscape.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Profile Image & Info */}
          <div className="text-center lg:text-left">
            <div className="relative inline-block mb-8">
              <img
                src={profileImage}
                alt="Profile"
                className="w-64 h-64 rounded-full mx-auto lg:mx-0 object-cover elegant-shadow"
              />
              <div className="absolute -bottom-4 -right-4">
                <Badge className="bg-accent text-accent-foreground text-sm px-3 py-1">
                  Available for Opportunities
                </Badge>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-center lg:justify-start gap-3">
                <Award className="h-6 w-6 text-accent" />
                <span className="text-lg font-semibold">CFA Level 1 Candidate</span>
              </div>
              
              <p className="text-lg leading-relaxed text-muted-foreground">
                I'm passionate about leveraging artificial intelligence and machine learning 
                to solve complex financial challenges. With a strong foundation in quantitative 
                finance and hands-on experience in data science, I specialize in building 
                intelligent systems that drive business value in the fintech space.
              </p>

              <p className="text-lg leading-relaxed text-muted-foreground">
                Currently preparing for the CFA Level 1 examination, I combine traditional 
                financial knowledge with modern technology to create innovative solutions 
                for risk management, fraud detection, and automated investment strategies.
              </p>
            </div>
          </div>

          {/* Skills Grid */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="elegant-shadow hover:glow-shadow smooth-transition">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Brain className="h-8 w-8 text-primary" />
                    <h3 className="text-xl font-semibold">AI & ML Expertise</h3>
                  </div>
                  <p className="text-muted-foreground">
                    Advanced machine learning algorithms, deep learning, and neural networks 
                    for predictive modeling and pattern recognition.
                  </p>
                </CardContent>
              </Card>

              <Card className="elegant-shadow hover:glow-shadow smooth-transition">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <TrendingUp className="h-8 w-8 text-accent" />
                    <h3 className="text-xl font-semibold">Fintech Focus</h3>
                  </div>
                  <p className="text-muted-foreground">
                    Specialized knowledge in financial markets, risk assessment, 
                    and regulatory compliance within technology-driven environments.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Technical Skills */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-center">Technical Skills</h3>
              {Object.entries(skills).map(([category, skillList]) => (
                <Card key={category} className="elegant-shadow">
                  <CardContent className="p-4">
                    <h4 className="font-semibold mb-3 text-primary">{category}</h4>
                    <div className="flex flex-wrap gap-2">
                      {skillList.map((skill) => (
                        <Badge key={skill} variant="secondary" className="text-sm">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}