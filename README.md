# 🧪 AI Experiment Lab

<div align="center">

![AI Experiment Lab](https://images.pexels.com/photos/2166711/pexels-photo-2166711.jpeg?auto=compress&cs=tinysrgb&w=1200&h=400&fit=crop)

**Predict. Analyze. Discover.**

A cutting-edge platform for creating experimental scenarios, predicting outcomes with AI, and analyzing risks in real-time.

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](https://choosealicense.com/licenses/mit/)
[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-blue.svg)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Ready-green.svg)](https://supabase.com/)

</div>

---

## ✨ Features

### 🔬 Core Functionality

- **Experiment Creation** - Define custom experiment scenarios with interactive parameter sliders
- **AI-Powered Predictions** - Advanced AI algorithms generate multiple outcome predictions
- **Risk & Probability Analysis** - Comprehensive risk assessment with confidence scores
- **Multi-Category Support** - Physics, Chemistry, Biology, Engineering, Economics, Environmental
- **Real-Time Dashboard** - Live statistics and experiment monitoring
- **Scenario Comparison** - Compare up to 3 experiments side-by-side
- **Complete History Tracking** - Detailed timeline of all experiments with expandable views

### 🎨 User Experience

- **Scientific Dashboard** - Professional data visualization with key metrics
- **Interactive Parameter Sliders** - Smooth, responsive controls for experiment parameters
- **Beautiful Animations** - Fluid transitions and eye-catching visual effects
- **Responsive Design** - Perfect on mobile, tablet, and desktop devices
- **Dark Theme** - Modern, easy-on-the-eyes interface optimized for focus
- **Real-Time Updates** - Instant feedback and dynamic content loading

### 🧠 Advanced Features

- **Dynamic Parameter System** - Add unlimited custom parameters to experiments
- **Multiple Outcome Predictions** - AI generates optimistic, realistic, and pessimistic scenarios
- **Factor Analysis** - Detailed breakdown of contributing factors and their impact
- **Confidence Scoring** - AI confidence levels for each prediction
- **Timeline Projections** - Short, medium, and long-term outcome estimates
- **Risk Level Classification** - Low, Medium, High, and Critical risk categorization

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Supabase account (free tier available)

### Installation

1. **Clone the repository**

```bash
git clone <repository-url>
cd ai-experiment-lab
```

2. **Install dependencies**

```bash
npm install
```

3. **Configure Environment Variables**

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. **Start the development server**

```bash
npm run dev
```

5. **Open your browser**

Navigate to `http://localhost:5173`

---

## 🏗️ Architecture

### Tech Stack

- **Frontend Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with custom animations
- **Database**: Supabase (PostgreSQL)
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Type Checking**: TypeScript 5.5

### Project Structure

```
ai-experiment-lab/
├── src/
│   ├── components/
│   │   ├── Dashboard.tsx          # Main dashboard with stats
│   │   ├── ExperimentForm.tsx     # Experiment creation form
│   │   ├── HistoryView.tsx        # Experiment history timeline
│   │   └── ComparisonView.tsx     # Scenario comparison tool
│   ├── lib/
│   │   ├── supabase.ts            # Supabase client config
│   │   ├── types.ts               # TypeScript type definitions
│   │   └── ai-predictor.ts        # AI prediction engine
│   ├── App.tsx                    # Main app component
│   ├── main.tsx                   # Entry point
│   └── index.css                  # Global styles & animations
├── public/                        # Static assets
├── supabase/
│   └── migrations/                # Database migrations
└── package.json                   # Dependencies & scripts
```

### Database Schema

The platform uses three main tables:

1. **experiments** - Stores experiment scenarios and parameters
2. **predictions** - Contains AI-generated predictions and risk analysis
3. **comparisons** - Manages scenario comparison data

All tables have Row Level Security (RLS) enabled with public access policies for the demo.

---

## 📊 How It Works

### 1. Create Experiment

Users define an experiment by:
- Entering a title and description
- Selecting a category (Physics, Chemistry, etc.)
- Adding custom parameters with slider controls
- Setting parameter values (0-100)

### 2. AI Prediction

The AI prediction engine:
- Analyzes experiment parameters
- Generates three outcome scenarios (optimistic, realistic, pessimistic)
- Calculates probability distributions
- Assesses risk levels
- Determines confidence scores
- Identifies key contributing factors

### 3. View Results

Users can:
- See predictions in the dashboard
- Review detailed factor analysis
- Check risk levels and probabilities
- View confidence scores
- Access complete experiment history

### 4. Compare Scenarios

The comparison tool allows:
- Selection of up to 3 experiments
- Side-by-side metric comparison
- Risk distribution visualization
- Key insights generation
- Average confidence and risk calculations

---

## 🎯 Use Cases

### Scientific Research
- Model experimental outcomes before conducting real experiments
- Compare different parameter configurations
- Assess risks in laboratory procedures

### Engineering Projects
- Simulate system behaviors under various conditions
- Evaluate design alternatives
- Predict potential failure modes

### Business Planning
- Forecast market scenarios
- Analyze investment risks
- Compare strategic options

### Education
- Teach scientific methodology
- Demonstrate cause-and-effect relationships
- Practice hypothesis testing

---

## 🎨 Design Philosophy

The AI Experiment Lab embraces a **scientific aesthetic** with:

- **Professional Color Palette**: Blue/cyan gradients suggesting technology and precision
- **Glass Morphism**: Translucent panels with backdrop blur effects
- **Smooth Animations**: Fade-ins, slides, and scale transitions for visual polish
- **Hover Effects**: Interactive feedback with scale transforms and glow effects
- **Responsive Grid Layouts**: Adapts seamlessly to any screen size
- **Typography Hierarchy**: Clear information architecture with proper font scaling

---

## 🔧 Configuration

### Customize Categories

Edit `src/components/ExperimentForm.tsx` to add or modify categories:

```typescript
const categories = [
  { id: 'your_category', name: 'Your Category', icon: '🎯' },
  // Add more categories
];
```

### Adjust Risk Calculations

Modify `src/lib/ai-predictor.ts` to customize risk assessment:

```typescript
const categoryConfigs: Record<string, PredictionConfig> = {
  your_category: {
    baseRisk: 30,
    volatility: 0.15,
    confidenceFactors: ['factor1', 'factor2'],
  },
};
```

---

## 📈 Roadmap

- [ ] User authentication and personalized experiments
- [ ] Export experiments as PDF reports
- [ ] Advanced data visualization charts
- [ ] Machine learning model training on historical data
- [ ] Collaborative experiment sharing
- [ ] API for external integrations
- [ ] Real-time collaboration features
- [ ] Custom AI model configuration

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow the existing code style
- Add TypeScript types for all new code
- Test on multiple screen sizes
- Update README for new features
- Keep components focused and reusable

---

## 🐛 Bug Reports

Found a bug? Please open an issue with:
- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)
- Browser and device information

---

## 📄 License

This project is licensed under the **MIT License** - see the LICENSE file for details.

### What this means:
- ✅ Commercial use allowed
- ✅ Modification allowed
- ✅ Distribution allowed
- ✅ Private use allowed
- ⚠️ No liability or warranty

---

## 👨‍💻 Author

**Achref Rhouma**

Created with passion to empower researchers, engineers, and innovators worldwide.

---

## 🙏 Acknowledgments

- **React Team** - For the amazing framework
- **Supabase** - For the powerful backend platform
- **Tailwind CSS** - For the utility-first styling approach
- **Lucide** - For the beautiful icon library
- **Pexels** - For high-quality stock photos

---

## 💡 Tips & Tricks

### Optimal Parameter Configuration
- Start with balanced parameters (around 50) for realistic predictions
- Extreme values (0 or 100) lead to more dramatic predictions
- Use 4-6 parameters for best AI analysis accuracy

### Understanding Risk Levels
- **Low (0-25)**: Minimal risk, high success probability
- **Medium (25-50)**: Moderate risk, standard procedures sufficient
- **High (50-75)**: Significant risk, enhanced precautions needed
- **Critical (75-100)**: Extreme risk, expert supervision required

### Interpreting Confidence Scores
- **60-70%**: Standard confidence for new experiments
- **70-85%**: Good confidence with sufficient parameters
- **85-95%**: High confidence with comprehensive data

---

## 📞 Support

Need help? Have questions?

- 📧 Email: support@experimentlab.io
- 💬 Discussions: Use GitHub Discussions
- 🐛 Bug Reports: GitHub Issues
- 📖 Documentation: This README

---

<div align="center">

**Built with ❤️ using React, TypeScript, and Supabase**

⭐ Star this repository if you find it helpful!

</div>
