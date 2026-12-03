import { useEffect, useState } from "react";

const API = "http://localhost:3150/api";

export default function App() {
  const [user, setUser] = useState(null);
  const [email, setEmail] = useState("maria@example.com");
  const [jelszo_hash, setJelszo_hash] = useState("seed");
  const [munkak, setMunkak] = useState([]);
  const [cim, setCim] = useState("");
  const [dij, setDij] = useState(3150);
  const [hely, setHely] = useState("");

  async function betolt() {
    const res = await fetch(`${API}/jobs`);
    const data = await res.json();
    setMunkak(data);
  }

  useEffect(() => {
    fetch(`${API}/jobs`)
      .then((res) => res.json())
      .then((data) => setMunkak(data));
  }, []);

  async function belepes(e) {
    e.preventDefault();
    const res = await fetch(`${API}/users/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, jelszo_hash }),
    });
    const data = await res.json();
    if (!res.ok) return alert(data.hiba || "Hiba");
    setUser(data);
  }

  async function ujMunka(e) {
    e.preventDefault();
    await fetch(`${API}/jobs`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        megbizo_id: user.id,
        cim,
        leiras: "Teszt",
        kategoria: "Fűnyírás",
        dijazas: Number(dij),
        hatarido: "2026-12-20",
        helyszin: hely,
      }),
    });
    setCim("");
    setHely("");
    betolt();
  }

  async function jelentkezes(jobId) {
    await fetch(`${API}/applications`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ job_id: jobId, diak_id: user.id }),
    });
    alert("Jelentkezve!");
  }

  return (
    <div>
      <h1>NeighborDo</h1>

      {!user ? (
        <form onSubmit={belepes}>
          <input value={email} onChange={(e) => setEmail(e.target.value)} />
          <input
            type="password"
            value={jelszo_hash}
            onChange={(e) => setJelszo_hash(e.target.value)}
          />
          <button>Belépés</button>
        </form>
      ) : (
        <p>
          Belépve: <b>{user.nev}</b> ({user.szerepkor}){" "}
          <button onClick={() => setUser(null)}>Kilépés</button>
        </p>
      )}

      {user?.szerepkor === "megbizo" && (
        <form onSubmit={ujMunka}>
          <h3>Új munka</h3>
          <input
            placeholder="Cím"
            value={cim}
            onChange={(e) => setCim(e.target.value)}
            required
          />
          <input
            type="number"
            value={dij}
            onChange={(e) => setDij(e.target.value)}
            required
          />
          <input
            placeholder="Helyszín"
            value={hely}
            onChange={(e) => setHely(e.target.value)}
            required
          />
          <button>Mentés</button>
        </form>
      )}

      <h3>Munkák</h3>
      <ul>
        {munkak.map((m) => (
          <li key={m.id}>
            {m.cim} - {m.dijazas} Ft ({m.helyszin}){" "}
            {user?.szerepkor === "diak" && (
              <button onClick={() => jelentkezes(m.id)}>Jelentkezés</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
