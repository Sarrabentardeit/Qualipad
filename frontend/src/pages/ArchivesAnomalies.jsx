import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function ArchivesAnomalies() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedModule, setSelectedModule] = useState('all')
  const [selectedAnomalies, setSelectedAnomalies] = useState([])
  const [showFilters, setShowFilters] = useState(false)

  const anomalies = [
    {
      id: 1,
      date: '21/12/2025 22:00',
      entreprise: "ALEXANN' - SESSION TEST",
      module: 'Nettoyage / Désinfection',
      designation: 'Grillade',
      probleme: 'Relevé non effectué prévu le 21/12/2025 22:00, pour le matériel Grillade - zone: Cuisine',
      etat: 'non-corrigee',
      actionsCorrectives: '',
      zone: 'Cuisine'
    },
    {
      id: 2,
      date: '21/12/2025 22:00',
      entreprise: "ALEXANN' - SESSION TEST",
      module: 'Nettoyage / Désinfection',
      designation: 'Bains maris',
      probleme: 'Relevé non effectué prévu le 21/12/2025 22:00, pour le matériel Bains maris - zone: Cuisine',
      etat: 'non-corrigee',
      actionsCorrectives: '',
      zone: 'Cuisine'
    },
    {
      id: 3,
      date: '21/12/2025 22:00',
      entreprise: "ALEXANN' - SESSION TEST",
      module: 'Relevé de température',
      designation: 'Chambre froide',
      probleme: 'Température hors norme détectée',
      etat: 'en-cours',
      actionsCorrectives: 'Vérification en cours par l\'équipe technique',
      zone: 'Stockage'
    },
    {
      id: 4,
      date: '20/12/2025 14:30',
      entreprise: "ALEXANN' - SESSION TEST",
      module: 'Nettoyage / Désinfection',
      designation: 'Sol',
      probleme: 'Nettoyage non effectué selon le planning',
      etat: 'corrigee',
      actionsCorrectives: 'Nettoyage effectué le 21/12/2025 08:00',
      zone: 'Préparation'
    },
    {
      id: 5,
      date: '20/12/2025 10:15',
      entreprise: "ALEXANN' - SESSION TEST",
      module: 'Relevé de température',
      designation: 'Congélateur divers',
      probleme: 'Température critique détectée',
      etat: 'corrigee',
      actionsCorrectives: 'Réparation effectuée, température normalisée',
      zone: 'Stockage'
    },
  ]

  const modules = ['Tous', 'Nettoyage / Désinfection', 'Relevé de température', 'Contrôle Réception', 'Changement d\'huile']

  const filteredAnomalies = anomalies.filter(anomaly => {
    const matchesSearch = 
      anomaly.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      anomaly.probleme.toLowerCase().includes(searchTerm.toLowerCase()) ||
      anomaly.zone.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = selectedStatus === 'all' || anomaly.etat === selectedStatus
    const matchesModule = selectedModule === 'all' || anomaly.module === selectedModule
    
    return matchesSearch && matchesStatus && matchesModule
  })

  const getStatusBadge = (etat) => {
    const badges = {
      'non-corrigee': 'bg-red-100 text-red-700 border-red-200',
      'en-cours': 'bg-blue-100 text-blue-700 border-blue-200',
      'corrigee': 'bg-green-100 text-green-700 border-green-200'
    }
    return badges[etat] || badges['non-corrigee']
  }

  const getStatusLabel = (etat) => {
    const labels = {
      'non-corrigee': 'Non corrigée',
      'en-cours': 'En cours',
      'corrigee': 'Corrigée'
    }
    return labels[etat] || 'Inconnu'
  }

  const handleSelectAll = () => {
    if (selectedAnomalies.length === filteredAnomalies.length) {
      setSelectedAnomalies([])
    } else {
      setSelectedAnomalies(filteredAnomalies.map(a => a.id))
    }
  }

  const handleSelectAnomaly = (id) => {
    setSelectedAnomalies(prev =>
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    )
  }

  const handleExportCSV = () => {
    alert('Export CSV en cours...')
  }

  return (
    <div className="space-y-4">
      {/* Filters and Actions */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-wrap gap-3 flex-1">
          <div className="relative flex-1 min-w-[200px]">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Rechercher..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none text-sm"
            />
          </div>
          
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none text-sm bg-white"
          >
            <option value="all">Tous les statuts</option>
            <option value="non-corrigee">Non corrigée</option>
            <option value="en-cours">En cours</option>
            <option value="corrigee">Corrigée</option>
          </select>

          <select
            value={selectedModule}
            onChange={(e) => setSelectedModule(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none text-sm bg-white"
          >
            {modules.map(module => (
              <option key={module} value={module === 'Tous' ? 'all' : module}>{module}</option>
            ))}
          </select>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Filtres
          </button>
        </div>

        <div className="flex gap-2">
          {selectedAnomalies.length > 0 && (
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
              Appliquer pour la sélection ({selectedAnomalies.length})
            </button>
          )}
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Export (CSV)
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left">
                  <input
                    type="checkbox"
                    checked={selectedAnomalies.length === filteredAnomalies.length && filteredAnomalies.length > 0}
                    onChange={handleSelectAll}
                    className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                  />
                </th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Entreprise</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Module</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Désignation</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Problème</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">État</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions Correctives</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredAnomalies.map((anomaly) => (
                <tr key={anomaly.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <input
                      type="checkbox"
                      checked={selectedAnomalies.includes(anomaly.id)}
                      onChange={() => handleSelectAnomaly(anomaly.id)}
                      className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                    />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{anomaly.date}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{anomaly.entreprise}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded">
                      {anomaly.module}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{anomaly.designation}</div>
                    <div className="text-xs text-gray-500 mt-1">Zone: {anomaly.zone}</div>
                  </td>
                  <td className="px-6 py-4 max-w-md">
                    <div className="text-sm text-gray-900 line-clamp-2">{anomaly.probleme}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(anomaly.etat)}`}>
                      {getStatusLabel(anomaly.etat)}
                    </span>
                  </td>
                  <td className="px-6 py-4 max-w-md">
                    <div className="text-sm text-gray-600">{anomaly.actionsCorrectives || '-'}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => navigate(`/anomalies/${anomaly.id}`)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Voir"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => navigate(`/anomalies/${anomaly.id}/traiter`)}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                        title="Traiter"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </button>
                      <button
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Supprimer"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Éléments par page</span>
            <select className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-red-500 focus:border-transparent outline-none bg-white">
              <option>10</option>
              <option>25</option>
              <option>50</option>
              <option>100</option>
            </select>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">1 - {filteredAnomalies.length} sur {filteredAnomalies.length}</span>
            <div className="flex items-center space-x-2">
              <button className="p-2 text-gray-400 hover:text-gray-600 disabled:opacity-50" disabled>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button className="p-2 text-gray-400 hover:text-gray-600 disabled:opacity-50" disabled>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ArchivesAnomalies

