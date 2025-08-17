import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github } from "lucide-react"
import creditRiskImage from "@/assets/credit-risk-project.jpg"
import fraudDetectionImage from "@/assets/fraud-detection-project.jpg"
import roboAdvisorImage from "@/assets/robo-advisor-project.jpg"

const projects = [
  {
    title: "Credit Risk Scoring Model",
    description: "Advanced machine learning model for predicting creditworthiness using ensemble methods and feature engineering. Achieved 92% accuracy with XGBoost and comprehensive risk assessment.",
    image: creditRiskImage,
    tech: ["Python", "XGBoost", "Pandas", "Scikit-learn", "Flask"],
    github: "#",
    demo: "#",
    category: "Machine Learning"
  },
  {
    title: "Real-time Fraud Detection",
    description: "ML-powered system for detecting fraudulent transactions in real-time using anomaly detection algorithms. Processes 10k+ transactions per second with sub-100ms latency.",
    image: fraudDetectionImage,
    tech: ["Python", "TensorFlow", "Apache Kafka", "Redis", "Docker"],
    github: "#",
    demo: "#",
    category: "Fintech Security"
  },
  {
    title: "AI-Powered Robo Advisor",
    description: "Intelligent investment advisory platform using NLP for sentiment analysis and portfolio optimization. Automated rebalancing based on market conditions and user risk profiles.",
    image: roboAdvisorImage,
    tech: ["Python", "spaCy", "Flask", "React", "PostgreSQL"],
    github: "#",
    demo: "#",
    category: "Investment Tech"
  },
  {
    title: "Quantitative Trading Strategy",
    description: "Systematic trading strategy using momentum and mean-reversion signals. Backtested across multiple asset classes with risk-adjusted returns analysis.",
    image: creditRiskImage, // Reusing image for now
    tech: ["Python", "pandas", "yfinance", "Jupyter", "QuantLib"],
    github: "#",
    demo: "#",
    category: "Quantitative Finance"
  },
  {
    title: "ESG Impact Analyzer",
    description: "NLP-based system for analyzing ESG (Environmental, Social, Governance) impact scores from corporate reports and news sentiment for sustainable investing decisions.",
    image: fraudDetectionImage, // Reusing image for now
    tech: ["Python", "NLTK", "FastAPI", "MongoDB", "Plotly"],
    github: "#",
    demo: "#",
    category: "Sustainable Finance"
  },
  {
    title: "Market Volatility Predictor",
    description: "Deep learning model for predicting market volatility using LSTM networks trained on multiple financial indicators and alternative data sources.",
    image: roboAdvisorImage, // Reusing image for now
    tech: ["Python", "PyTorch", "NumPy", "Streamlit", "AWS"],
    github: "#",
    demo: "#",
    category: "Risk Management"
  }
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Featured Projects</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A showcase of AI/ML solutions in fintech, demonstrating expertise in 
            risk management, fraud detection, and quantitative finance.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={index} 
              className="elegant-shadow hover:glow-shadow smooth-transition transform hover:-translate-y-2 overflow-hidden"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover smooth-transition hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary/90 text-primary-foreground">
                    {project.category}
                  </Badge>
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-xl">{project.title}</CardTitle>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-3 pt-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Github className="mr-2 h-4 w-4" />
                    Code
                  </Button>
                  <Button size="sm" className="flex-1">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Demo
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="px-8">
            <Github className="mr-2 h-5 w-5" />
            View All Projects on GitHub
          </Button>
        </div>
      </div>
    </section>
  )
}