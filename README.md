# Kanzurrizk Portfolio Website

A modern, responsive React + Vite portfolio website showcasing professional work, skills, and achievements.

![Portfolio Screenshot](https://github.com/user-attachments/assets/a5e8886e-06d8-4785-8741-746694701614)

## Features

✨ **Modern Design**: Clean, professional dark theme with cyan accents  
📱 **Fully Responsive**: Optimized for desktop, tablet, and mobile devices  
⚡ **Fast Performance**: Built with Vite for lightning-fast development and builds  
🎨 **Beautiful UI**: Smooth animations and modern design patterns  
📧 **Contact Form**: Functional email form sending to testkanzur@gmail.com  
🧭 **Easy Navigation**: Responsive navigation with mobile hamburger menu  

## Sections

- **Home**: Hero section with introduction and call-to-action buttons
- **About**: Personal information, skills, and statistics
- **Achievements**: Certifications, awards, and professional milestones
- **Projects**: Portfolio showcase with filtering capabilities
- **Contact**: Contact form and social media links

## Tech Stack

- **Frontend**: React 19, JavaScript (ES6+)
- **Build Tool**: Vite 7
- **Routing**: React Router DOM
- **Styling**: CSS3 with modern features
- **Email Service**: EmailJS integration ready
- **Icons**: Emoji-based icons for modern appeal

## Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/kanzurrizkW/Portfolio-Kanzurrizk.git
   cd Portfolio-Kanzurrizk
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx          # Navigation component
│   ├── Home.jsx            # Home page component
│   ├── About.jsx           # About page component
│   ├── Achievements.jsx    # Achievements page component
│   ├── Projects.jsx        # Projects page component
│   ├── Contact.jsx         # Contact page component
│   └── *.css               # Component-specific styles
├── App.jsx                 # Main app component with routing
├── main.jsx                # App entry point
└── index.css               # Global styles
```

## Mobile Responsive

The website is fully responsive and includes:
- Mobile-first design approach
- Hamburger menu for mobile navigation
- Optimized layouts for all screen sizes
- Touch-friendly interface elements

![Mobile View](https://github.com/user-attachments/assets/75f8fb21-1185-4b0c-9801-0367a9054674)

## Contact Form

The contact form is configured to send emails to **testkanzur@gmail.com** and includes:
- Form validation
- Loading states
- Success/error messaging
- Responsive design

## Customization

To customize the portfolio for your own use:
1. Update personal information in component files
2. Replace project data in `Projects.jsx`
3. Modify achievements in `Achievements.jsx`
4. Update contact email in `Contact.jsx`
5. Customize colors in CSS files

## License

This project is open source and available under the [MIT License](LICENSE).
