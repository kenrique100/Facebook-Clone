# Facebook Login & Signup Project

A responsive Facebook-style login and signup page with full validation, built for a school project.

## Features

- Responsive design that works on mobile and desktop
- Complete form validation for all fields
- SQLite database for user storage
- Session-based authentication
- Facebook-style UI with accurate colors and layout

## Installation

1. Clone or download this repository
2. Install Node.js if you don't have it already
3. Run `npm install` to install dependencies
4. Run `npm start` to start the server
5. Open `http://localhost:3000` in your browser

## Project Structure

- `index.html` - Home/Landing page
- `login.html` - Login page
- `signup.html` - Signup page
- `styles.css` - All CSS styles
- `script.js` - Frontend JavaScript with validation
- `server.js` - Backend server with database
- `package.json` - Project dependencies

## Database

The project uses SQLite which creates a `database.db` file automatically. No additional setup is required.

## Hosting Recommendations

For your school project, you can host this on:

1. **Heroku** - Free tier available, easy deployment
2. **Glitch** - Free and instant hosting
3. **Replit** - Online IDE with hosting
4. **Vercel** or **Netlify** - For frontend only (without backend)

## Testing Credentials

You can create your own account using the signup form. The system will validate:
- Email format
- Password strength
- Birthday (must be 13+ years old)
- All required fields

## Security Notes

- Passwords are hashed with bcrypt
- Sessions are used for authentication
- Input validation on both client and server side

## License

This project is for educational purposes only.