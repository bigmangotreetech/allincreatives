# Creative Studio - Flask Web Application

A modern, responsive Flask web application with beautiful animations and microinteractions.

## Features

- 🎨 Modern design with black (#000000), yellow (#fcee21), and white (#ffffff) theme
- 📱 Fully responsive layout using Bootstrap 5
- ✨ Smooth animations and microinteractions
- 🎬 Video showcase for portfolio work
- 🚀 Fast and lightweight

## Installation

1. Install Python dependencies:
```bash
pip install -r requirements.txt
```

2. Run the application:
```bash
python app.py
```

3. Open your browser and navigate to:
```
http://localhost:5000
```

## Project Structure

```
allin/
├── app.py              # Main Flask application
├── requirements.txt    # Python dependencies
├── templates/
│   └── index.html     # Homepage template
└── static/
    ├── style.css      # Custom styles and animations
    └── script.js      # JavaScript for interactions
```

## Features Overview

### Navigation
- Fixed navbar with smooth scroll
- Logo with pulse animation
- Hover effects on navigation links

### Hero Section
- Full-screen hero with background image
- Scale-in animation on load
- Parallax scroll effect

### Work Section
- Video showcases with hover-to-play
- Smooth fade-in animations on scroll
- Interactive "More Info" buttons with ripple effect

### Contact Section
- Email link with hover animation
- Social media links
- Clean, minimal design

## Customization

You can customize the content by editing the `work_items` list in `app.py`:

```python
work_items = [
    {
        'id': 1,
        'title': 'Your Project Title',
        'description': 'Your project description',
        'video': 'path/to/your/video.mp4'
    }
]
```

## Technologies Used

- **Backend**: Flask 3.0.0
- **Frontend**: Bootstrap 5.3.2
- **Fonts**: Google Fonts (Poppins)
- **Animations**: CSS3 + JavaScript

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - Feel free to use this project for your portfolio or commercial purposes.

