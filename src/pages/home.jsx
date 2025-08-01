import { useEffect, useState } from "react";
import axios from "axios";
import EventCard from "../components/eventcard";

function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true); // Tambahan: untuk state loading
  const [error, setError] = useState(null);     // Tambahan: untuk error handling

  useEffect(() => {
    axios.get("/api/events")
      .then((res) => {
        console.log("DATA:", res.data); // Debug: cek struktur response

        // Tangani jika data langsung berupa array
        if (Array.isArray(res.data)) {
          setEvents(res.data);
        }
        // Tangani jika data berbentuk object dengan key `events`
        else if (Array.isArray(res.data.events)) {
          setEvents(res.data.events);
        } else {
          throw new Error("Format data dari API tidak dikenali.");
        }
      })
      .catch((err) => {
        console.error("Gagal mengambil data events:", err);
        setError("Gagal memuat acara.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="p-4">Memuat acara...</p>;
  }

  if (error) {
    return <p className="p-4 text-red-500">{error}</p>;
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Daftar Acara Kampus</h1>
      {events.length === 0 ? (
        <p>Tidak ada acara tersedia.</p>
      ) : (
        events.map((event) => (
          <EventCard key={event.event_id} event={event} />
        ))
      )}
    </div>
  );
}

export default Home;
