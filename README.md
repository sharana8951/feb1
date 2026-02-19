# Netflix-style app with OMDB

- **Register** and **Login** with a colorful Netflix-style auth UI.
- After login, **browse and search** movies/series using the [OMDB API](https://www.omdbapi.com/).
- Click a title to see full details (plot, cast, rating, etc.).

## Run

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (e.g. http://localhost:5173).

## Features

- Registration page with name, email, password
- Login page (email only for demo; no real password check)
- Protected browse page: search OMDB, view results, open detail modal
- OMDB API key and base URL configured in `src/services/omdb.js`
