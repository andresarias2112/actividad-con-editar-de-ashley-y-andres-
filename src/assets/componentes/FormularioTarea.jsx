import { useState } from "react"

export default function FormularioTarea({ alAgregar }) {
  const [tarea, setTarea] = useState("")

  const manejarEnvio = (e) => {
    e.preventDefault()
    if (!tarea.trim()) return
    alAgregar(tarea)
    setTarea("")
  }

  return (
    <form onSubmit={manejarEnvio} className="flex gap-3">
      <input
        type="text"
        placeholder="Escribe una tarea..."
        value={tarea}
        onChange={(e) => setTarea(e.target.value)}
        className="flex-1 rounded-xl px-4 py-2 border border-gray-300 shadow-sm 
                   focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400"
      />
      <button
        type="submit"
        className="rounded-xl bg-indigo-600 px-5 py-2 text-white font-medium shadow 
                   hover:bg-indigo-700 transition"
      >
        ➕ Agregar
      </button>
    </form>
  )
}
