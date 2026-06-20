import { Navbar } from '@/components/Navbar';

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="pt-16 px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Dashboard de DevTrack</h1>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Tarjeta de proyectos */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Mis Proyectos</h2>
              <p className="text-gray-600">Seguí el progreso de tus proyectos y tareas asignadas.</p>
            </div>

            {/* Tarjeta de tareas */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Tareas Pendientes</h2>
              <p className="text-gray-600">Manejá tus tareas diarias y prioridades.</p>
            </div>

            {/* Tarjeta de colaboración */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Colaboradores</h2>
              <p className="text-gray-600">Invitá a miembros a tus proyectos.</p>
            </div>

            {/* Tarjeta de métricas */}
            <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Métricas</h2>
              <p className="text-gray-600">Visualizá tu productividad y progreso.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}