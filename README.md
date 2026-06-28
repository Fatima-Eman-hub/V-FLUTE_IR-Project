
# V-FLUTE

V-FLUTE is a multimodal figurative language retrieval system focused on memes, sarcasm, metaphors, and other figurative forms. This repository includes:

- A cleaned dataset and precomputed embeddings
- A Flask backend that exposes a simple search API
- A polished HTML/CSS frontend that reproduces the Gradio dashboard style (tabs, colors, fonts, and content) so you can run a web demo without Gradio

The frontend intentionally mirrors the look-and-feel of the project's Gradio prototype while remaining a static HTML/CSS/JS implementation so you can deploy it easily.

## What this project does

- Builds a search experience over a cleaned figurative-language dataset
- Retrieves similar claims using semantic similarity on processed text
- Offers a polished HTML/CSS frontend for interactive exploration
- Keeps the original notebook-based workflow available for experimentation

## Project structure

- app.py: Flask web application serving the frontend and search API
- templates/index.html: landing page and demo UI
- static/styles.css: visual design and responsive layout
- static/app.js: client-side interaction for the search experience
- cleaned_data/train_clean.csv: cleaned training examples used by the demo
- embeddings/: pretrained embedding assets from the training workflow
- checkpoints/: saved model checkpoints and related artefacts

## Local setup

1. Create and activate a Python environment
   ```bash
   python -m venv .venv
   .venv\Scripts\activate
   ```
2. Install dependencies
   ```bash
   pip install -r requirements.txt
   ```
3. Start the application
   ```bash
   python app.py
   ```
4. Open your browser at http://localhost:5000

Frontend pages
- Overview — project summary and example queries
- Query Analysis — enter queries, adjust image/text fusion weight, view top-5 results, predicted label, and reasoning
- Retrieval Gallery — show ranked images (ranks 2–5)
- Architecture — pipeline diagram and notes
- Metrics & History — model comparison and recent search history

## Demo workflow

1. Open the homepage.
2. Enter a query such as "a night owl", "internet speed frustration", or "a ray of sunshine".
3. Review the closest matching examples with their labels, phenomena, and explanations.

## Deployment notes

This repository is prepared for deployment with Flask and Gunicorn. A Render configuration file is included for quick hosting.

### Render deployment

1. Create a new Render web service.
2. Connect this GitHub repository.
3. Use the existing render.yaml settings.
4. Render will install dependencies and launch the app with Gunicorn.

## Technologies

- Python
- Flask
- scikit-learn
- pandas
- NumPy
- HTML/CSS/JavaScript

Styling and assets
- The frontend uses the `DM Sans` + `Space Mono` fonts and a light, Gradio-like color scheme. Replace placeholder images in the demo by adding image files and wiring them into the dataset assets; README image slots can be updated later.

## GitHub and collaboration

The project is structured for straightforward GitHub publishing. After creating your repository, you can add it with:

```bash

git init
git add .
git commit -m "Initial web deployment setup"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main

Updated UI and README
-- The repository's `templates/index.html`, `static/styles.css`, and `static/app.js` have been updated to reproduce the Gradio UI style, navigation and content. If you'd like I can now commit and push these changes to your remote repository (requires that your local Git remote `origin` is set and you have push access).
```

## Notes

The original notebook-based workflow remains available in the repository, while the web experience now runs through a modern HTML/CSS frontend and an API endpoint for search.
