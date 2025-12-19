# 🌌 Star Wars Search Frontend

Frontend built with **React + Vite + TypeScript + TailwindCSS**, consuming a **SWAPI-based API**, allowing users to search and view **Movies** and **People** using a **single Detail Page**.

---

## ✨ Features

* 🔍 Search for **Movies** or **People**
* 📄 Single detail page (`/details/:type/:id`)
* 🔗 Navigation between related items:

  * Movie → Characters
  * People → Movies
* ⏳ Loading states
* ❌ Friendly error messages
* ♻️ Reusable and centralized API logic
* 🚀 Simple and objective UI

---

## 🧰 Technologies

* **React 18**
* **Vite**
* **TypeScript**
* **Tailwind CSS**
* **Axios**
* **React Router DOM**

---

## 📦 Main dependencies

```json
{
  "react": "^18.x",
  "react-dom": "^18.x",
  "react-router-dom": "^6.x",
  "axios": "^1.x",
  "tailwindcss": "^3.x"
}
```

---

## 🚀 Running the project locally

### 1️⃣ Requirements

* **Node.js** >= 18
* **npm** or **yarn**

Check versions:

```bash
node -v
npm -v
```

---

### 2️⃣ Clone the repository

```bash
git clone <REPOSITORY_URL>
cd <PROJECT_NAME>
```

---

### 3️⃣ Install dependencies

```bash
npm install
```

or

```bash
yarn
```

---

### 4️⃣ Start the project

```bash
npm run dev
```

or

```bash
yarn dev
```

---

### 5️⃣ Open in the browser

```txt
http://localhost:5173
```

---

## 📁 Folder structure

```txt
src/
├── api/
│   └── api.ts            # API communication functions
│
├── pages/
│   ├── Metrics.tsx       # Metrics page
│   ├── Home.tsx          # Search page
│   └── Details.tsx       # Detail page (movie / people)
│
├── types/
│   └── index.ts          # TypeScript interfaces (MovieDetails, PeopleDetails)
│
├── utils/
│   ├── extractId.ts      # Extracts ID from SWAPI URLs
│   └── helpers.ts        # Helper functions
│
├── App.tsx               # Application routes
├── main.tsx              # Entry point
└── index.css             # Tailwind CSS
```

---

## 🔀 Application routes

| Route                | Description                   |
| -------------------- | ----------------------------- |
| `/`                  | Search home                   |
| `/details/:type/:id` | Detail page (movie or people) |
| `/metrics`           | Metrics page                  |


Examples:

* `/details/movie/1`
* `/details/people/3`
* `/metrics`


---

## 🔄 Related navigation

* **Movies**

  * Displays a list of Characters
  * Each character links to the Detail Page

* **People**

  * Displays a list of Movies
  * Each movie links to the Detail Page

The `type` is automatically handled through the URL.

---

## ⚠️ Error handling

* No results found
* Detail not found
* Clear loading states
* Search button disabled when input is empty

---

## 📌 Important notes

* There is **only one detail page**
* The `type` (**movie / people**) always comes from the URL
* The API returns invalid URLs → IDs are extracted on the frontend
* Related-item logic is centralized in `api.ts`

---

## 🧪 Next steps (optional)

* Skeleton loaders
* Frontend cache
* Tests with Vitest
* Pagination
* UI improvements

---

## 👨‍💻 Author

Developed by **Maycon Rick**
Frontend focused on **clarity, reusability, and clean architecture**.
