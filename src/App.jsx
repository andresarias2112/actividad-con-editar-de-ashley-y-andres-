import { useState ,useEffect} from "react"
import FormularioTarea from "./assets/componentes/FormularioTarea";
import ListaTareas from "./assets/componentes/ListaTareas";


export default function App() {
  const [tareas, setTareas] = useState([])
  const [filtro, setFiltro] = useState("todas") // todas | completadas | pendientes

  // ✅ Cargar tareas desde localStorage
  useEffect(() => {
    const guardadas = JSON.parse(localStorage.getItem("tareas")) || []
    setTareas(guardadas)
  }, [])

  // ✅ Guardar cada cambio en localStorage
  useEffect(() => {
    localStorage.setItem("tareas", JSON.stringify(tareas))
  }, [tareas])

  const agregarTarea = (texto) => {
    setTareas([...tareas, { texto, completada: false }])
  }

  const eliminarTarea = (indice) => {
    setTareas(tareas.filter((_, i) => i !== indice))
  }

  const editarTarea = (indice, nuevoTexto) => {
    const nuevas = [...tareas]
    nuevas[indice].texto = nuevoTexto
    setTareas(nuevas)
  }

  const toggleCompletada = (indice) => {
    const nuevas = [...tareas]
    nuevas[indice].completada = !nuevas[indice].completada
    setTareas(nuevas)
  }

  // ✅ Filtrar tareas
  const tareasFiltradas = tareas.filter((t) => {
    if (filtro === "completadas") return t.completada
    if (filtro === "pendientes") return !t.completada
    return true
  })

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 p-6">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-8 border border-gray-200">
        <h1 className="text-3xl font-bold text-indigo-700 text-center mb-6">
          ⭐ Lista de Tareas ⭐
        </h1>

        <div className="mb-6">
          <FormularioTarea alAgregar={agregarTarea} />
        </div>

        {/* Filtros */}
        <div className="flex justify-center gap-3 mb-6">
          <button
            onClick={() => setFiltro("todas")}
            className={`px-4 py-2 rounded-lg font-medium ${
              filtro === "todas"
                ? "bg-indigo-600 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            Todas
          </button>
          <button
            onClick={() => setFiltro("completadas")}
            className={`px-4 py-2 rounded-lg font-medium ${
              filtro === "completadas"
                ? "bg-green-600 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            Completadas
          </button>
          <button
            onClick={() => setFiltro("pendientes")}
            className={`px-4 py-2 rounded-lg font-medium ${
              filtro === "pendientes"
                ? "bg-yellow-500 text-white"
                : "bg-gray-200 text-gray-700"
            }`}
          >
            Pendientes
          </button>
        </div>

        {/* Lista */}
        <div className="bg-gray-50 rounded-2xl p-4 shadow-inner">
          <ListaTareas
            tareas={tareasFiltradas}
            alEliminar={eliminarTarea}
            alEditar={editarTarea}
            alToggle={toggleCompletada}
          />
        </div>
      </div>
    </div>
  )
}