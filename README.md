# Ohara (in progress)

Ohara is a **practice project** built to learn backend development. The goal is a private feed for each university where students can ask questions and share notes, past exam papers, and useful links.

The backend currently supports registration, login, logout, and a protected `/api/auth/me` route. Login uses an HTTP-only cookie and is rate-limited.

Auth code lives in [backend/src/modules/auth](backend/src/modules/auth). For registration and login, the route calls a controller to validate the request. The controller calls the service to look up users, hash or check passwords, and issue login tokens. The controller then sends the HTTP response.

## 📁 Planned project structure

During registration, students will select their university from a dropdown populated from the University model. The User model will store the selected university's ID in `universityId`. The university's name and other details will live in its own record, which many users can reference. The campus feed will show posts for the university saved on the signed-in user's account.

```text
📁 ohara/
├── 📁 backend/src/
│   ├── app.ts                       # Express app and routes
│   ├── server.ts                    # Start the API
│   ├── 📁 config/                   # Database connection
│   ├── 📁 middleware/               # Auth guard, rate limiting, errors
│   ├── 📁 utils/                    # Shared API error class
│   └── 📁 modules/
│       ├── 📁 auth/                 # Accounts, login and sessions
│       │   ├── auth.routes.ts
│       │   ├── auth.controller.ts
│       │   ├── auth.service.ts
│       │   └── auth.validator.ts
│       ├── 📁 user/                 # User model
│       │   └── user.model.ts        # Planned: store the selected universityId
│       ├── 📁 universities/         # Planned: registration dropdown options
│       │   └── university.model.ts  # University name and other details
│       ├── 📁 posts/                # Next: campus feed, questions and links
│       └── 📁 attachments/          # Later: PDFs, photos and videos
├── 📁 frontend/src/                 # Planned React + TypeScript app
│   ├── 📁 features/
│   │   ├── 📁 auth/                 # Sign up with a university dropdown
│   │   └── 📁 feed/                 # Read and write campus posts
│   ├── 📁 components/               # Shared UI
│   └── 📁 api/                      # Calls to the backend
└── 📁 vison/                        # Project diagram
```

In the planned feed, students can post a Drive link to notes or a past paper, or share a Telegram group. Direct uploads come later.

[Download the diagram (PDF)](vison/ohara-structure.pdf) · [View the image (PNG)](vison/ohara-structure.png)
