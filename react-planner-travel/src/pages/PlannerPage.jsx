import { useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

function PlannerPage() {
  const [trips, setTrips] = useLocalStorage("trips", []);
  const [form, setForm] = useState({
    city: "",
    start: "",
    end: "",
    activities: "",
  });

  // ✅ formateador simple para mostrar fechas guardadas como YYYY-MM-DD
  function formatDateLabel(dateStr) {
    if (!dateStr) return "";
    const [y, m, d] = dateStr.split("-");
    return `${d}/${m}/${y}`;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  }

  function addTrip(e) {
    e.preventDefault();

    if (!form.city || !form.start || !form.end) {
      alert("Por favor completa todos los campos");
      return;
    }

    if (form.end < form.start) {
      alert("La fecha final no puede ser antes de la inicial");
      return;
    }

    // 🔎 Verificar solapamiento usando strings YYYY-MM-DD
    const conflict = trips.some((t) => {
      // No hay conflicto si el nuevo termina antes que el otro empiece,
      // o empieza después que el otro termine
      const noConflict = form.end < t.start || form.start > t.end;
      return !noConflict;
    });

    if (conflict) {
      alert("Ya tienes un viaje en esas fechas. Elige otro rango.");
      return;
    }

    const newTrip = {
      id: Date.now(),
      city: form.city,
      start: form.start,
      end: form.end,
      activities: form.activities
        ? form.activities.split(",").map((a) => a.trim()).filter(Boolean)
        : [],
    };

    setTrips([...trips, newTrip]);

    // reset form
    setForm({
      city: "",
      start: "",
      end: "",
      activities: "",
    });
  }

  function removeTrip(id) {
    setTrips((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <div className="space-y-6">
      {/* Card: Crear viaje */}
      <section className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border dark:border-gray-700 p-5">
        <h2 className="text-lg font-semibold mb-3">Crear nuevo viaje</h2>
        <form onSubmit={addTrip} className="grid md:grid-cols-4 gap-3">
          <input
            name="city"
            value={form.city}
            onChange={handleChange}
            placeholder="Ciudad / destino"
            className="border rounded-xl px-3 py-2 bg-white dark:bg-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600"
          />
          <input
            type="date"
            name="start"
            value={form.start}
            onChange={handleChange}
            className="border rounded-xl px-3 py-2 bg-white dark:bg-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600"
          />
          <input
            type="date"
            name="end"
            value={form.end}
            onChange={handleChange}
            className="border rounded-xl px-3 py-2 bg-white dark:bg-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600"
          />
          <div className="md:col-span-4 grid grid-cols-1 md:grid-cols-5 gap-3">
            <input
              name="activities"
              value={form.activities}
              onChange={handleChange}
              placeholder="Actividades (separadas por coma)"
              className="border rounded-xl px-3 py-2 bg-white dark:bg-gray-900 dark:text-gray-100 border-gray-300 dark:border-gray-600 md:col-span-4"
            />
            <button
              type="submit"
              className="rounded-xl px-4 py-2 bg-black text-white hover:opacity-90"
            >
              Agregar
            </button>
          </div>
        </form>
      </section>

      {/* Lista de viajes */}
      <section className="space-y-3">
        <h3 className="text-base font-semibold">Tus itinerarios</h3>
        {trips.length === 0 && (
          <p className="text-gray-500">
            Aún no hay viajes. Crea el primero arriba 👆
          </p>
        )}
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {trips.map((t) => (
            <li
              key={t.id}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="font-medium">{t.city}</h4>
                  <p className="text-sm text-gray-600">
                    {formatDateLabel(t.start)} — {formatDateLabel(t.end)}
                  </p>
                </div>
                <button
                  onClick={() => removeTrip(t.id)}
                  className="text-sm text-red-600 hover:underline"
                >
                  Eliminar
                </button>
              </div>

              {t.activities?.length > 0 && (
                <div className="mt-3">
                  <p className="text-xs text-gray-500 mb-1">Actividades</p>
                  <ul className="flex flex-wrap gap-2">
                    {t.activities.map((a, i) => (
                      <li
                        key={i}
                        className="text-xs px-2 py-1 rounded-full bg-gray-100 border"
                      >
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default PlannerPage;
