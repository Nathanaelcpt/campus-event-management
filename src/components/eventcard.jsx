import { Link } from "react-router-dom";

const EventCard = ({ event }) => {
  return (
    <div className="border rounded-xl p-4 shadow-md mb-4">
      <h2 className="text-xl font-semibold">{event.title}</h2>
      <p>Tanggal: {event.date}</p>
      <p>Poin: {event.points}</p>
      <p>Jenis: {event.is_mandatory ? "Wajib" : "Opsional"}</p>
      <Link
        to={`/register/${event.event_id}`}
        className="mt-2 inline-block bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
      >
        Daftar
      </Link>
    </div>
  );
};

export default EventCard;
