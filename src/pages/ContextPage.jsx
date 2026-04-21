import { useAppContext } from '../context/AppContext.jsx'

export function ContextPage() {
  const { studentName, setStudentName, theme, toggleTheme } = useAppContext()

  return (
    <section>
      <h2>useContext</h2>
      <p className="note">
        Hodnoty studentName a theme se sdili mezi strankami bez prop drillingu.
      </p>

      <div className="card">
        <div className="stack">
          <label htmlFor="student-name">Jmeno studenta:</label>
          <input
            id="student-name"
            value={studentName}
            onChange={(event) => setStudentName(event.target.value)}
          />
        </div>

        <p>
          Aktualni student: <strong>{studentName || 'nezadano'}</strong>
        </p>
        <p>
          Aktivni tema: <strong>{theme}</strong>
        </p>

        <button onClick={toggleTheme}>Prepnout theme</button>
      </div>
    </section>
  )
}
