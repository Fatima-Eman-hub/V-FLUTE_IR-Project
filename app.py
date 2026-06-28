
import os
from typing import List, Dict, Any

import pandas as pd
from flask import Flask, jsonify, render_template, request
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

app = Flask(__name__)

DATA_PATH = os.path.join("cleaned_data", "train_clean.csv")


def load_dataset() -> pd.DataFrame:
    if not os.path.exists(DATA_PATH):
        raise FileNotFoundError(f"Dataset not found at {DATA_PATH}")

    df = pd.read_csv(DATA_PATH)
    df = df.fillna("")
    df["search_text"] = (
        df["claim_clean"].astype(str) + " " + df["explanation_clean"].astype(str)
    )
    return df


def build_index(df: pd.DataFrame):
    vectorizer = TfidfVectorizer(
        ngram_range=(1, 2),
        stop_words="english",
        min_df=1,
    )
    matrix = vectorizer.fit_transform(df["search_text"].tolist())
    return vectorizer, matrix


DATAFRAME = load_dataset()
VECTORIZER, EMBEDDINGS = build_index(DATAFRAME)


@app.get("/")
def index():
    return render_template("index.html")


@app.get("/health")
def health():
    return jsonify({"status": "ok", "rows": int(len(DATAFRAME))})


@app.post("/api/search")
def search():
    payload = request.get_json(silent=True) or {}
    query = (payload.get("query") or "").strip()

    if not query:
        return jsonify({"results": []})

    query_vector = VECTORIZER.transform([query])
    similarity_scores = cosine_similarity(query_vector, EMBEDDINGS).flatten()
    top_indices = similarity_scores.argsort()[::-1][:5]

    results: List[Dict[str, Any]] = []
    for idx in top_indices:
        score = float(similarity_scores[idx])
        if score < 0.01:
            continue
        row = DATAFRAME.iloc[idx]
        results.append(
            {
                "claim": row.get("claim", ""),
                "label": row.get("label", ""),
                "phenomenon": row.get("phenomenon", ""),
                "explanation": row.get("explanation", ""),
                "score": round(score, 3),
                "source_dataset": row.get("source_dataset", ""),
            }
        )

    return jsonify({"results": results})


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=False)
