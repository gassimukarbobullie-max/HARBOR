# HARBOR

**A freelance marketplace for Sierra Leone.**

HARBOR connects clients with independent professionals across Sierra Leone. Clients can browse talent and post projects, and freelancers can build a profile, showcase their skills and find work.

[Live Demo](# HARBOR

**A freelance marketplace for Sierra Leone.**

HARBOR connects clients with independent professionals across Sierra Leone. Clients can browse talent and post projects, and freelancers can build a profile, showcase their skills and find work.

[Live Demo](YOUR-LIVE-SITE-LINK) · [Report an Issue](../../issues)

## Features

- **Find Talent:** browse freelancer profiles and explore services by category
- **Find Work:** browse open projects posted by clients
- **Explore Skills:** a skills directory organised into categories
- **Profiles:** separate profile creation for freelancers and clients
- **Post a Project:** clients can publish a project brief
- **Dashboard:** a personal area for managing profile activity
- **Contact form:** visitors can send a message that is delivered straight to the site owner's email, powered by [Formspree](https://formspree.io)
- **Responsive design:** works on phones, tablets and desktops
- **Accessible by design:** skip link, semantic landmarks, labelled form fields and keyboard focus styles

## Tech Stack

- HTML5
- CSS3 (shared styles plus one stylesheet per page)
- Vanilla JavaScript (ES modules), with no frameworks or build step
- [Formspree](https://formspree.io) for contact form email delivery
- Google Fonts (Poppins and Inter)

## Getting Started

No installation or build step is needed. Because the project uses ES modules, run it through a local web server rather than opening the files directly.

```bash
# 1. Clone the repository
git clone https://github.com/YOUR-USERNAME/YOUR-REPO.git
cd YOUR-REPO

# 2. Start a local server
python3 -m http.server 8000

# 3. Open in your browser
# http://localhost:8000
```

You can also use the **Live Server** extension in Visual Studio Code.

## Project Structure

```
├── index.html / index.css / index.js        # Home page
├── find-talent.*                            # Browse freelancers
├── find-work.*                              # Browse projects
├── explore-skills.*  category.*             # Skills directory
├── create-freelancer-profile.*              # Freelancer onboarding
├── create-client-profile.*                  # Client onboarding
├── post-project.*   project-details.*       # Projects
├── freelancer-profile.*   dashboard.*       # Profiles and dashboard
├── login.*                                  # Login and sign up
├── about.*   contact.*                      # Information pages
├── privacy.*   terms.*                      # Legal pages
├── css/                                     # Shared stylesheets
├── js/                                      # Shared JavaScript modules
└── assets/                                  # Images and icons
```

Each page has its own `.html`, `.css` and `.js` file at the top level. Shared code lives in `css/` and `js/`.

## Contact Form Setup

The contact page sends messages through Formspree.

1. Create a free form at [formspree.io](https://formspree.io) and copy its endpoint URL.
2. In `contact.html`, set the form's `action` to your endpoint:
   ```html
   <form id="contactForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
3. Verify your email address in the Formspree dashboard.

The form includes a hidden honeypot field to reduce spam. Submissions appear in your Formspree dashboard and are forwarded to your inbox.

## Data Storage

This version is a front-end project with **no database or backend**. Accounts, profiles, projects and applications are stored in the visitor's own browser using `localStorage`, so data does not sync between devices. It is a working prototype and not yet a production marketplace. A future version would add a server-side backend with secure authentication.

## Roadmap

- [ ] Server-side authentication and database
- [ ] Real messaging between clients and freelancers
- [ ] Locally hosted, optimised images
- [ ] Project payments and reviews

## Contributing

Suggestions and improvements are welcome.

1. Fork the repository
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push the branch: `git push origin feature/your-feature`
5. Open a pull request

## Authors

- **Gassimu Karbo Bullie**
- **Aminata Osman Bangura**
- **Haja Asuma Sow**
- **Benjamin Sam Bangura**
- **Matilda Rugiatu Turay**

Freetown, Sierra Leone

## License

This project is licensed under the [MIT License](LICENSE).) · [Report an Issue](../../issues)

## Features

- **Find Talent:** browse freelancer profiles and explore services by category
- **Find Work:** browse open projects posted by clients
- **Explore Skills:** a skills directory organised into categories
- **Profiles:** separate profile creation for freelancers and clients
- **Post a Project:** clients can publish a project brief
- **Dashboard:** a personal area for managing profile activity
- **Contact form:** visitors can send a message that is delivered straight to the site owner's email, powered by [Formspree](https://formspree.io)
- **Responsive design:** works on phones, tablets and desktops
- **Accessible by design:** skip link, semantic landmarks, labelled form fields and keyboard focus styles

## Tech Stack

- HTML5
- CSS3 (shared styles plus one stylesheet per page)
- Vanilla JavaScript (ES modules), with no frameworks or build step
- [Formspree](https://formspree.io) for contact form email delivery
- Google Fonts (Poppins and Inter)

## Getting Started

No installation or build step is needed. Because the project uses ES modules, run it through a local web server rather than opening the files directly.

```bash
# 1. Clone the repository
git clone https://github.com/YOUR-USERNAME/YOUR-REPO.git
cd YOUR-REPO

# 2. Start a local server
python3 -m http.server 8000

# 3. Open in your browser
# http://localhost:8000
```

You can also use the **Live Server** extension in Visual Studio Code.

## Project Structure

```
├── index.html / index.css / index.js        # Home page
├── find-talent.*                            # Browse freelancers
├── find-work.*                              # Browse projects
├── explore-skills.*  category.*             # Skills directory
├── create-freelancer-profile.*              # Freelancer onboarding
├── create-client-profile.*                  # Client onboarding
├── post-project.*   project-details.*       # Projects
├── freelancer-profile.*   dashboard.*       # Profiles and dashboard
├── login.*                                  # Login and sign up
├── about.*   contact.*                      # Information pages
├── privacy.*   terms.*                      # Legal pages
├── css/                                     # Shared stylesheets
├── js/                                      # Shared JavaScript modules
└── assets/                                  # Images and icons
```

Each page has its own `.html`, `.css` and `.js` file at the top level. Shared code lives in `css/` and `js/`.

## Contact Form Setup

The contact page sends messages through Formspree.

1. Create a free form at [formspree.io](https://formspree.io) and copy its endpoint URL.
2. In `contact.html`, set the form's `action` to your endpoint:
   ```html
   <form id="contactForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
3. Verify your email address in the Formspree dashboard.

The form includes a hidden honeypot field to reduce spam. Submissions appear in your Formspree dashboard and are forwarded to your inbox.

## Data Storage

This version is a front-end project with **no database or backend**. Accounts, profiles, projects and applications are stored in the visitor's own browser using `localStorage`, so data does not sync between devices. It is a working prototype and not yet a production marketplace. A future version would add a server-side backend with secure authentication.

## Roadmap

- [ ] Server-side authentication and database
- [ ] Real messaging between clients and freelancers
- [ ] Locally hosted, optimised images
- [ ] Project payments and reviews

## Contributing

Suggestions and improvements are welcome.

1. Fork the repository
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push the branch: `git push origin feature/your-feature`
5. Open a pull request

## Authors

- **Gassimu Karbo Bullie**
- **Aminata Osman Bangura**
- **Haja Asuma Sow**
- **Benjamin Sam Bangura**
- **Matilda Rugiatu Turay**
Freetown, Sierra Leone
#screenshort
<img width="1862" height="4717" alt="Screenshot 2026-12-16 at 03-57-18 HARBOR — Find talent  Build great work" src="https://github.com/user-attachments/assets/1060e1c1-0fd6-4991-b44d-a3034511f90a" />

<img width="1860" height="2236" alt="Screenshot 2026-12-16 at 03-57-43 Find talent HARBOR" src="https://github.com/user-attachments/assets/b459eff2-8318-4c29-a0a9-74af8c6a71ae" />

<img width="1868" height="2238" alt="image" src="https://github.com/user-attachments/assets/aebf96f2-a376-42c2-85b4-2e7ed6864f40" />

<img width="1868" height="2708" alt="image" src="https://github.com/user-attachments/assets/6fc4ebde-a32c-4680-805d-8f42754fb54e" />

<img width="1868" height="1513" alt="image" src="https://github.com/user-attachments/assets/935d311a-e067-425b-8e4f-be3d4e8869a1" />



## License

This project is licensed under the [MIT License](LICENSE).
