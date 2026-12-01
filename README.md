
# Tembea Kenya 🌍

Tembea Kenya is a responsive travel discovery website designed to help users explore destinations across Kenya.

The project showcases Kenyan destinations, provides destination search and filtering, displays estimated travel costs and allows visitors to submit travel inquiries.

## Features

- Responsive design for mobile, tablet and desktop.
- Accessible mobile navigation.
- Dynamic destination cards generated using JavaScript.
- Destination search by name.
- Region-based destination filtering.
- Live destination result count.
- Available and sold-out destination indicators.
- Estimated total trip cost calculations.
- Contact form validation.
- Accessible error messages and form feedback.

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES Modules)
- DOM Manipulation
- Git and GitHub

## Project Structure

```text
TEMBEA-KENYA/
├── index.html
├── destinations.html
├── about.html
├── contact.html
├── CSS/
│   └── style.css
├── js/
│   ├── data.js
│   └── main.js
├── images/
└── README.md
```

## How to View Locally

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Make sure the images folder and JavaScript files are present.
4. Install or enable the Live Server extension in VS Code.
5. Right-click `index.html`.
6. Select **Open with Live Server**.
7. Explore the website in your browser.

JavaScript ES modules should be tested using a local development server rather than opening the HTML file directly.

## How Destination Search Works

Users can search destinations by name and filter destinations by region.

The search and region filter work together. For example, selecting Coast and searching for Diani displays destinations that match both conditions.

## JavaScript and DOM Manipulation

The project uses JavaScript to generate destination cards dynamically from an array of destination objects.

Static HTML card structure is created first. Destination information is then added using `textContent` and element properties such as `src` and `alt`.

Using `textContent` instead of inserting destination information through `innerHTML` helps prevent untrusted text from being interpreted as HTML. It makes the rendering process safer.

## Form Validation

The contact form checks:

- Full name is provided.
- Email is provided and contains `@`.
- Message is provided and contains at least 20 characters.

Invalid fields display accessible error messages. A successful validation displays a confirmation message.

The current form is a frontend demonstration. It does not transmit or permanently store inquiries.

## Deployment

The website can be deployed using GitHub Pages or Netlify.

After deployment, add your live website URL here:

**Live Website:** Add your deployed URL.

## Future Improvements

- Connect a real travel or accommodation API.
- Add destination photographs and detailed destination pages.
- Connect the inquiry form to a backend.
- Add user accounts and saved destinations.
- Add real accommodation prices and availability.

## Author

Elyas Jimale Shimoy

## License

This project is available under the MIT License.
