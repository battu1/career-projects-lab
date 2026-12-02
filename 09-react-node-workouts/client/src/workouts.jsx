import { useEffect, useState } from 'react';

export default function App() {
  const [workouts, setWorkouts] = useState([]);
  const [message, setMessage] = useState('');

  async function loadWorkouts() {
    const response = await fetch('/api/workouts');
    if (!response.ok) throw new Error('Could not load workouts');
    setWorkouts(await response.json());
  }

  useEffect(() => {
    loadWorkouts().catch((error) => setMessage(error.message));
  }, []);

  async function submit(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const response = await fetch('/api/workouts', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        activity: form.get('activity'),
        minutes: Number(form.get('minutes')),
        workoutDate: form.get('workoutDate'),
      }),
    });
    const result = await response.json();
    if (!response.ok) {
      setMessage(result.error || 'Could not save workout');
      return;
    }
    formElement.reset();
    setMessage('Workout saved');
    await loadWorkouts();
  }

  return (
    <main>
      <h1>Workout Tracker</h1>
      <form onSubmit={submit}>
        <label>Activity <input name="activity" required maxLength="80" /></label>
        <label>Minutes <input name="minutes" type="number" min="1" max="1440" required /></label>
        <label>Date <input name="workoutDate" type="date" required /></label>
        <button type="submit">Save workout</button>
      </form>
      <p role="status">{message}</p>
      <h2>Recent workouts</h2>
      <ul>
        {workouts.map((item) => (
          <li key={item.id}>{item.workout_date.slice(0, 10)}: {item.activity}, {item.minutes} minutes</li>
        ))}
      </ul>
    </main>
  );
}
