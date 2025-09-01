import ItemTarea from "./ItemTarea"

export default function ListaTareas({ tareas, alEliminar, alEditar, alToggle }) {
  return (
    <ul className="space-y-3">
      {tareas.length === 0 ? (
        <p className="text-gray-400 text-center italic">🌟 No hay tareas 🌟</p>
      ) : (
        tareas.map((t, i) => (
          <ItemTarea
            key={i}
            tarea={t}
            alEliminar={() => alEliminar(i)}
            alEditar={(nuevoTexto) => alEditar(i, nuevoTexto)}
            alToggle={() => alToggle(i)}
          />
        ))
      )}
    </ul>
  )
}
