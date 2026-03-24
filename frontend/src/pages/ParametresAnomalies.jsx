function ParametresAnomalies() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Paramètres des anomalies</h2>
        
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Délai d'alerte (jours)
            </label>
            <input
              type="number"
              defaultValue={7}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none"
            />
            <p className="text-xs text-gray-500 mt-1">Nombre de jours avant alerte pour une anomalie non traitée</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Notification par email
            </label>
            <div className="flex items-center space-x-3">
              <button className="relative inline-flex h-6 w-11 items-center rounded-full bg-green-500 transition-colors">
                <span className="inline-block h-4 w-4 transform translate-x-6 rounded-full bg-white transition-transform"></span>
              </button>
              <span className="text-sm text-gray-600">Activer les notifications par email</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Modules à surveiller
            </label>
            <div className="space-y-2">
              {['Nettoyage / Désinfection', 'Relevé de température', 'Contrôle Réception', 'Changement d\'huile'].map((module) => (
                <label key={module} className="flex items-center space-x-2">
                  <input type="checkbox" defaultChecked className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500" />
                  <span className="text-sm text-gray-700">{module}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200">
            <button className="px-6 py-2 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all">
              Enregistrer les paramètres
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ParametresAnomalies

