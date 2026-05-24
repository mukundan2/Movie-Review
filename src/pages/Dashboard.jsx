import { useMemo, useState } from 'react'
import './Dashboard.css'

const movies = [
  {
    id: 'orion',
    title: 'Orion: Dark Horizon',
    genre: 'Sci-Fi',
    rating: 4.8,
    summary: 'An atmospheric space thriller with emotional depth and surprising twists.',
  },
  {
    id: 'echoes',
    title: 'Echoes of Tomorrow',
    genre: 'Drama',
    rating: 4.6,
    summary: 'A moving story of family, memory, and the choices we live with.',
  },
  {
    id: 'nightfall',
    title: 'Nightfall Chase',
    genre: 'Action',
    rating: 4.5,
    summary: 'A high-energy thriller filled with razor-sharp pacing and fun action set pieces.',
  },
]

const initialReviews = [
  {
    movieId: 'orion',
    reviewer: 'Alex',
    comment: 'Beautiful world-building and a memorable lead performance.',
    score: 5,
  },
  {
    movieId: 'echoes',
    reviewer: 'Maya',
    comment: 'The emotional beats landed perfectly and the soundtrack is lovely.',
    score: 4,
  },
]

function Dashboard({ name, onLogout }) {
  const [selectedMovieId, setSelectedMovieId] = useState(movies[0].id)
  const [reviewText, setReviewText] = useState('')
  const [score, setScore] = useState(4)
  const [reviews, setReviews] = useState(initialReviews)

  const selectedMovie = useMemo(
    () => movies.find((movie) => movie.id === selectedMovieId) || movies[0],
    [selectedMovieId],
  )

  const handleReviewSubmit = (event) => {
    event.preventDefault()

    if (!reviewText.trim()) {
      return
    }

    setReviews((current) => [
      {
        movieId: selectedMovie.id,
        reviewer: name,
        comment: reviewText.trim(),
        score,
      },
      ...current,
    ])

    setReviewText('')
    setScore(4)
  }

  return (
    <div className="page dashboard-page">
      <div className="dashboard-top">
        <div>
          <p className="eyebrow">Good afternoon, {name}</p>
          <h1>Movie review dashboard</h1>
          <p className="text-muted">Track favorites, share quick reviews, and discover easy movie picks.</p>
        </div>
        <button className="secondary" type="button" onClick={onLogout}>
          Log out
        </button>
      </div>

      <div className="quick-stats panel">
        <div>
          <p className="card-label">Saved reviews</p>
          <h2>{reviews.length}</h2>
        </div>
        <div>
          <p className="card-label">Featured title</p>
          <h2>{selectedMovie.title}</h2>
        </div>
        <div>
          <p className="card-label">Mood</p>
          <h2>{selectedMovie.genre}</h2>
        </div>
      </div>

      <div className="grid-two">
        <section className="movie-selector panel">
          <h2>Pick a movie</h2>
          <p className="text-muted">Choose a title to review or browse through the latest recommendations.</p>

          <div className="movie-grid">
            {movies.map((movie) => (
              <button
                key={movie.id}
                type="button"
                className={movie.id === selectedMovieId ? 'movie-card active' : 'movie-card'}
                onClick={() => setSelectedMovieId(movie.id)}
              >
                <div>
                  <strong>{movie.title}</strong>
                  <p className="text-muted">{movie.genre}</p>
                </div>
                <span>{movie.rating.toFixed(1)}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="review-panel panel">
          <h2>Add a review</h2>
          <p className="text-muted">Share your impressions for {selectedMovie.title}.</p>

          <form className="review-form" onSubmit={handleReviewSubmit}>
            <label>
              Movie
              <select value={selectedMovieId} onChange={(event) => setSelectedMovieId(event.target.value)}>
                {movies.map((movie) => (
                  <option key={movie.id} value={movie.id}>{movie.title}</option>
                ))}
              </select>
            </label>

            <label>
              Rating
              <select value={score} onChange={(event) => setScore(Number(event.target.value))}>
                {[5, 4, 3, 2, 1].map((value) => (
                  <option key={value} value={value}>{value} star{value > 1 ? 's' : ''}</option>
                ))}
              </select>
            </label>

            <label>
              Review
              <textarea
                rows="5"
                value={reviewText}
                onChange={(event) => setReviewText(event.target.value)}
                placeholder="Write what you enjoyed or what surprised you..."
              />
            </label>

            <button className="primary" type="submit">Save review</button>
          </form>
        </section>
      </div>

      <section className="reviews-list panel">
        <div className="section-header">
          <h2>Recent reviews</h2>
          <p className="text-muted">A quick log of your latest thoughts and the movies you care about.</p>
        </div>
        <div className="review-cards">
          {reviews.map((review, index) => {
            const movie = movies.find((item) => item.id === review.movieId)
            return (
              <div key={`${review.movieId}-${index}`} className="review-card">
                <div className="review-card-top">
                  <div>
                    <strong>{movie?.title ?? 'Movie'}</strong>
                    <p className="text-muted">{review.reviewer}</p>
                  </div>
                  <span className="rating">{review.score}★</span>
                </div>
                <p>{review.comment}</p>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default Dashboard
