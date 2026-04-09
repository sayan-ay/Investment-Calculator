# Investment Calculator

A modern, responsive investment calculator built with React that helps you visualize the growth of your investments over time. Calculate compound interest, track yearly contributions, and see detailed year-by-year breakdowns of your investment portfolio.

![Investment Calculator](src/assets/money.png)

## 🚀 Features

- **Compound Interest Calculation**: Accurately calculates compound interest on your investments
- **Yearly Contributions**: Factor in regular yearly contributions to your investment
- **Detailed Breakdown**: View year-by-year investment growth, interest earned, and total returns
- **Responsive Design**: Clean, modern UI that works on all devices
- **Real-time Updates**: Instant calculations as you input your investment parameters
- **Professional Styling**: Built with Tailwind CSS and DaisyUI for a polished look

## 🛠️ Technologies Used

- **React 19** - Modern React with hooks and functional components
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **DaisyUI** - Component library for Tailwind CSS
- **ESLint** - Code linting and formatting

## 📋 Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

## 🔧 Installation

1. Clone the repository:

```bash
git clone https://github.com/sayan-ay/Investment-Calculator.git
cd Investment-Calculator
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4.Open your browser and navigate to http://localhost:5173 (or the port shown in the terminal).

Build for Production

```bash
npm run build
```

Preview Production Build

```bash
npm run preview
```

## 📖 Usage

1. **Current Investment**: Enter your initial investment amount
2. **Yearly Contribution**: Input how much you'll add to your investment each year
3. **Expected Return**: Enter the expected annual return rate (as a percentage)
4. **Investment Duration**: Specify how many years you plan to invest
5. **Calculate**: Click the calculate button to see your investment growth breakdown

The calculator will display a detailed table showing:

- Year-by-year investment growth
- Interest earned each year
- Total interest accumulated
- Your invested capital vs. total returns

## 🏗️ Project Structure

```
src/
├── assets/
│   └── money.png          # Header icon
├── components/
│   ├── App.jsx           # Main application component
│   ├── Form.jsx          # Investment input form
│   ├── Header.jsx        # Application header
│   └── Table.jsx         # Results display table
├── index.css             # Global styles and Tailwind imports
└── main.jsx             # Application entry point
```

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Vite](https://vitejs.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- UI components from [DaisyUI](https://daisyui.com/)
- Icons from [React Icons](https://react-icons.github.io/react-icons/)

---

**Calculate your investment future today! 💰📈**
