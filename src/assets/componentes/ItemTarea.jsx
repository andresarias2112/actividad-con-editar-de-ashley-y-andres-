import { useState } from "react"

export default function ItemTarea({ tarea, alEliminar, alEditar, alToggle }) {
  const [editando, setEditando] = useState(false)
  const [nuevoTexto, setNuevoTexto] = useState(tarea.texto)

  const guardarEdicion = () => {
    if (!nuevoTexto.trim()) return
    alEditar(nuevoTexto)
    setEditando(false)
  }

  return (
    <li className="flex items-center justify-between bg-white border border-gray-200 rounded-xl px-4 py-3 shadow-sm hover:shadow-md transition">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={tarea.completada}
          onChange={alToggle}
          className="w-5 h-5 accent-indigo-600"
        />

        {editando ? (
          <input
            type="text"
            value={nuevoTexto}
            onChange={(e) => setNuevoTexto(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        ) : (
          <span
            className={`font-medium ${
              tarea.completada ? "line-through text-gray-400" : "text-gray-700"
            }`}
          >
            {tarea.texto}
          </span>
        )}
      </div>

      <div className="flex gap-2">
        {editando ? (
          <button
            onClick={guardarEdicion}
            className="text-sm bg-green-500 px-3 py-1 rounded-lg text-white font-semibold hover:bg-green-600 transition"
          >
            Guardar
          </button>
        ) : (
          <button
            onClick={() => setEditando(true)}
            className="text-sm bg-blue-500 px-3 py-1 rounded-lg text-white font-semibold hover:bg-blue-600 transition"
          >
            Editar
          </button>
        )}
        <button
          onClick={alEliminar}
          className="text-sm bg-red-500 px-3 py-1 rounded-lg text-white font-semibold hover:bg-red-600 transition"
        >
          Eliminar
        </button>
      </div>
    </li>
  )
}
