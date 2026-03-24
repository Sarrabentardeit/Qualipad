function StatistiquesAnomalies() {
  const statsData = [
    { module: 'Nettoyage / Désinfection', total: 12, nonCorrigee: 8, enCours: 2, corrigee: 2 },
    { module: 'Relevé de température', total: 8, nonCorrigee: 3, enCours: 2, corrigee: 3 },
    { module: 'Contrôle Réception', total: 4, nonCorrigee: 1, enCours: 1, corrigee: 2 },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Statistiques par module</h2>
        
        <div className="space-y-4">
          {statsData.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">{stat.module}</h3>
                <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-semibold">
                  {stat.total} anomalies
                </span>
              </div>
              
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Non corrigées</span>
                    <span className="font-medium text-red-600">{stat.nonCorrigee}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-red-500 h-2 rounded-full"
                      style={{ width: `${(stat.nonCorrigee / stat.total) * 100}%` }}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">En cours</span>
                    <span className="font-medium text-blue-600">{stat.enCours}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: `${(stat.enCours / stat.total) * 100}%` }}
                    ></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Corrigées</span>
                    <span className="font-medium text-green-600">{stat.corrigee}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: `${(stat.corrigee / stat.total) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default StatistiquesAnomalies

