import { useParams } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { QRCodeCanvas } from 'qrcode.react';

function Register() {
  const { eventId } = useParams();
  const [form, setForm] = useState({ name: "", email: "" });
  const [registrationId, setRegistrationId] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/register", {
        ...form,
        event_id: eventId,
      });
      setRegistrationId(res.data.registration_id);
    } catch (err) {
      alert("Gagal mendaftar.");
    }
  };

  if (registrationId) {
    return (
      <div className="p-4">
        <h2 className="text-xl font-bold">Pendaftaran Berhasil</h2>
        <p>Silakan simpan QR Code berikut untuk check-in:</p>
        <QRCode value={registrationId} />
      </div>
    );
  }

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-2">Form Pendaftaran Acara</h2>
      <form onSubmit={handleSubmit} className="space-y-2">
        <input
          type="text"
          placeholder="Nama"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="border p-2 w-full rounded"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="border p-2 w-full rounded"
          required
        />
        <button className="bg-green-600 text-white px-4 py-2 rounded">
          Daftar
        </button>
      </form>
    </div>
  );
}

export default Register;
