import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Anomalies() {
  const navigate = useNavigate()
  const [activeView, setActiveView] = useState('archives')

  const stats = [
    {
      label: 'Total Anomalies',
      value: '24',
      change: '+3',
      color: 'red',
      icon: 'warning'
    },
    {
      label: 'En attente',
      value: '12',
      change: '+2',
      color: 'amber',
      icon: 'clock'
    },
    {
      label: 'En cours',
      value: '5',
      change: '-1',
      color: 'blue',
      icon: 'process'
    },
    {
      label: 'Corrigées',
      value: '7',
      change: '+4',
      color: 'green',
      icon: 'check'
    }
  ]

  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedModule, setSelectedModule] = useState('all')
  const [selectedAnomalies, setSelectedAnomalies] = useState([])
  const [showFilters, setShowFilters] = useState(false)
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const [selectedAnomaly, setSelectedAnomaly] = useState(null)

  // État pour les paramètres des anomalies
  const [anomalySettings, setAnomalySettings] = useState({
    'controle-reception-temp': true,
    'controle-reception-releve': true,
    'releve-temp-temp': true,
    'releve-temp-releve': true,
    'cuisson-temp': true,
    'cuisson-releve': true,
    'surgele-temp': true,
    'surgele-releve': true,
    'refroidissement-temp': true,
    'refroidissement-releve': true,
    'refroidissement-standalone-temp': true,
    'refroidissement-standalone-releve': true,
    'changement-huile-releve': true,
    'nettoyage-releve': true,
    'temp-service-temp': true,
    'temp-service-releve': true,
    'temp-livraison-temp': true,
    'temp-livraison-releve': true,
    'remise-temp-temp': true,
    'remise-temp-releve': true,
    'todo-list-releve': false
  })

  const toggleSetting = (key) => {
    setAnomalySettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const [anomaliesList, setAnomaliesList] = useState([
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
  ])

  const modules = ['Tous', 'Nettoyage / Désinfection', 'Relevé de température', 'Contrôle Réception', 'Changement d\'huile']

  const filteredAnomalies = anomaliesList.filter(anomaly => {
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

  const handleViewDetails = (anomaly) => {
    setSelectedAnomaly(anomaly)
    setShowDetailsModal(true)
  }

  const handleTraiter = (anomalyId) => {
    if (window.confirm('Voulez-vous marquer cette anomalie comme "En cours" ?')) {
      setAnomaliesList(prev => 
        prev.map(anomaly => 
          anomaly.id === anomalyId 
            ? { ...anomaly, etat: anomaly.etat === 'non-corrigee' ? 'en-cours' : 'corrigee' }
            : anomaly
        )
      )
      alert('Anomalie mise à jour avec succès!')
    }
  }

  const handleDelete = (anomalyId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette anomalie ?')) {
      setAnomaliesList(prev => prev.filter(anomaly => anomaly.id !== anomalyId))
      setSelectedAnomalies(prev => prev.filter(id => id !== anomalyId))
      alert('Anomalie supprimée avec succès!')
    }
  }

  const statsData = [
    { module: 'Nettoyage / Désinfection', total: 12, nonCorrigee: 8, enCours: 2, corrigee: 2 },
    { module: 'Relevé de température', total: 8, nonCorrigee: 3, enCours: 2, corrigee: 3 },
    { module: 'Contrôle Réception', total: 4, nonCorrigee: 1, enCours: 1, corrigee: 2 },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Anomalies</h1>
            <p className="text-gray-500 mt-1">Gérez et suivez toutes les anomalies détectées</p>
          </div>
        </div>
        <button
          onClick={() => navigate('/anomalies/ajouter')}
          className="flex items-center space-x-2 bg-gradient-to-r from-red-600 to-orange-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Rédiger une anomalie</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`p-2.5 rounded-lg ${
                stat.color === 'red' ? 'bg-red-50 text-red-600' :
                stat.color === 'amber' ? 'bg-amber-50 text-amber-600' :
                stat.color === 'blue' ? 'bg-blue-50 text-blue-600' :
                'bg-green-50 text-green-600'
              }`}>
                {stat.icon === 'warning' && (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                )}
                {stat.icon === 'clock' && (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
                {stat.icon === 'process' && (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                )}
                {stat.icon === 'check' && (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                stat.change.startsWith('+') ? 'bg-red-100 text-red-700' :
                stat.change.startsWith('-') ? 'bg-green-100 text-green-700' :
                'bg-gray-100 text-gray-700'
              }`}>
                {stat.change}
              </span>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</p>
              <p className="text-sm text-gray-500">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* View Buttons */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setActiveView('archives')}
          className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
            activeView === 'archives'
              ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-lg'
              : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
          </svg>
          <span>Archives</span>
        </button>
        <button
          onClick={() => setActiveView('statistiques')}
          className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
            activeView === 'statistiques'
              ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-lg'
              : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          <span>Statistiques</span>
        </button>
        <button
          onClick={() => setActiveView('parametres')}
          className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 ${
            activeView === 'parametres'
              ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-lg'
              : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
          }`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span>Paramètres</span>
        </button>
      </div>

      {/* Content Area */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        {activeView === 'archives' && (
          <div className="p-6 space-y-4">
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
                            onClick={() => handleViewDetails(anomaly)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Voir"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          </button>
                          <button
                            onClick={() => handleTraiter(anomaly.id)}
                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                            title="Traiter"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </button>
                          <button
                            onClick={() => handleDelete(anomaly.id)}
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
        )}

        {activeView === 'statistiques' && (
          <div className="p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Statistiques par module</h2>
            
            <div className="space-y-4">
              {statsData.map((stat, index) => (
                <div key={index} className="bg-gradient-to-r from-white to-gray-50 rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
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
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div
                          className="bg-red-500 h-2.5 rounded-full transition-all duration-500"
                          style={{ width: `${(stat.nonCorrigee / stat.total) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">En cours</span>
                        <span className="font-medium text-blue-600">{stat.enCours}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div
                          className="bg-blue-500 h-2.5 rounded-full transition-all duration-500"
                          style={{ width: `${(stat.enCours / stat.total) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-600">Corrigées</span>
                        <span className="font-medium text-green-600">{stat.corrigee}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2.5">
                        <div
                          className="bg-green-500 h-2.5 rounded-full transition-all duration-500"
                          style={{ width: `${(stat.corrigee / stat.total) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeView === 'parametres' && (
          <div className="p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Types d'anomalies</h2>
            
            <div className="space-y-4">
              {/* Contrôle Réception */}
              <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Contrôle Réception</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Température non satisfaisante activé</span>
                    <button 
                      onClick={() => toggleSetting('controle-reception-temp')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        anomalySettings['controle-reception-temp'] ? 'bg-green-500' : 'bg-gray-300'
                      }`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                        anomalySettings['controle-reception-temp'] ? 'translate-x-6' : 'translate-x-1'
                      }`}></span>
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Relevé non effectué dans les délais demandés activée</span>
                    <button 
                      onClick={() => toggleSetting('controle-reception-releve')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        anomalySettings['controle-reception-releve'] ? 'bg-green-500' : 'bg-gray-300'
                      }`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                        anomalySettings['controle-reception-releve'] ? 'translate-x-6' : 'translate-x-1'
                      }`}></span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Relevé de température */}
              <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Relevé de température</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Température non satisfaisante activé</span>
                    <button 
                      onClick={() => toggleSetting('releve-temp-temp')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        anomalySettings['releve-temp-temp'] ? 'bg-green-500' : 'bg-gray-300'
                      }`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                        anomalySettings['releve-temp-temp'] ? 'translate-x-6' : 'translate-x-1'
                      }`}></span>
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Relevé non effectué dans les délais demandés activée</span>
                    <button 
                      onClick={() => toggleSetting('releve-temp-releve')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        anomalySettings['releve-temp-releve'] ? 'bg-green-500' : 'bg-gray-300'
                      }`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                        anomalySettings['releve-temp-releve'] ? 'translate-x-6' : 'translate-x-1'
                      }`}></span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Cuisson, Refroidissement, Surgélation */}
              <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Cuisson, Refroidissement, Surgélation</h3>
                
                {/* Cuisson */}
                <div className="mb-4 pb-4 border-b border-gray-200">
                  <h4 className="text-base font-semibold text-gray-800 mb-3">Cuisson</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Température non satisfaisante activé</span>
                      <button 
                        onClick={() => toggleSetting('cuisson-temp')}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          anomalySettings['cuisson-temp'] ? 'bg-green-500' : 'bg-gray-300'
                        }`}
                      >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                          anomalySettings['cuisson-temp'] ? 'translate-x-6' : 'translate-x-1'
                        }`}></span>
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Relevé non effectué dans les délais demandés activée</span>
                      <button 
                        onClick={() => toggleSetting('cuisson-releve')}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          anomalySettings['cuisson-releve'] ? 'bg-green-500' : 'bg-gray-300'
                        }`}
                      >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                          anomalySettings['cuisson-releve'] ? 'translate-x-6' : 'translate-x-1'
                        }`}></span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Surgélation */}
                <div className="mb-4 pb-4 border-b border-gray-200">
                  <h4 className="text-base font-semibold text-gray-800 mb-3">Surgélation</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Température non satisfaisante activé</span>
                      <button 
                        onClick={() => toggleSetting('surgele-temp')}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          anomalySettings['surgele-temp'] ? 'bg-green-500' : 'bg-gray-300'
                        }`}
                      >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                          anomalySettings['surgele-temp'] ? 'translate-x-6' : 'translate-x-1'
                        }`}></span>
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Relevé non effectué dans les délais demandés activée</span>
                      <button 
                        onClick={() => toggleSetting('surgele-releve')}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          anomalySettings['surgele-releve'] ? 'bg-green-500' : 'bg-gray-300'
                        }`}
                      >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                          anomalySettings['surgele-releve'] ? 'translate-x-6' : 'translate-x-1'
                        }`}></span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Refroidissement */}
                <div>
                  <h4 className="text-base font-semibold text-gray-800 mb-3">Refroidissement</h4>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Température non satisfaisante activé</span>
                      <button 
                        onClick={() => toggleSetting('refroidissement-temp')}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          anomalySettings['refroidissement-temp'] ? 'bg-green-500' : 'bg-gray-300'
                        }`}
                      >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                          anomalySettings['refroidissement-temp'] ? 'translate-x-6' : 'translate-x-1'
                        }`}></span>
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-700">Relevé non effectué dans les délais demandés activée</span>
                      <button 
                        onClick={() => toggleSetting('refroidissement-releve')}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                          anomalySettings['refroidissement-releve'] ? 'bg-green-500' : 'bg-gray-300'
                        }`}
                      >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                          anomalySettings['refroidissement-releve'] ? 'translate-x-6' : 'translate-x-1'
                        }`}></span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Refroidissement */}
              <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Refroidissement</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Température non satisfaisante activé</span>
                    <button 
                      onClick={() => toggleSetting('refroidissement-standalone-temp')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        anomalySettings['refroidissement-standalone-temp'] ? 'bg-green-500' : 'bg-gray-300'
                      }`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                        anomalySettings['refroidissement-standalone-temp'] ? 'translate-x-6' : 'translate-x-1'
                      }`}></span>
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Relevé non effectué dans les délais demandés activée</span>
                    <button 
                      onClick={() => toggleSetting('refroidissement-standalone-releve')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        anomalySettings['refroidissement-standalone-releve'] ? 'bg-green-500' : 'bg-gray-300'
                      }`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                        anomalySettings['refroidissement-standalone-releve'] ? 'translate-x-6' : 'translate-x-1'
                      }`}></span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Changement d'Huile */}
              <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Changement d'Huile</h3>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Relevé non effectué dans les délais demandés activée</span>
                  <button 
                    onClick={() => toggleSetting('changement-huile-releve')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      anomalySettings['changement-huile-releve'] ? 'bg-green-500' : 'bg-gray-300'
                    }`}
                  >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                      anomalySettings['changement-huile-releve'] ? 'translate-x-6' : 'translate-x-1'
                    }`}></span>
                  </button>
                </div>
              </div>

              {/* Nettoyage/Désinfection */}
              <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Nettoyage/Désinfection</h3>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Relevé non effectué dans les délais demandés activée</span>
                  <button 
                    onClick={() => toggleSetting('nettoyage-releve')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      anomalySettings['nettoyage-releve'] ? 'bg-green-500' : 'bg-gray-300'
                    }`}
                  >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                      anomalySettings['nettoyage-releve'] ? 'translate-x-6' : 'translate-x-1'
                    }`}></span>
                  </button>
                </div>
              </div>

              {/* Température en Service */}
              <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Température en Service</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Température non satisfaisante activé</span>
                    <button 
                      onClick={() => toggleSetting('temp-service-temp')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        anomalySettings['temp-service-temp'] ? 'bg-green-500' : 'bg-gray-300'
                      }`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                        anomalySettings['temp-service-temp'] ? 'translate-x-6' : 'translate-x-1'
                      }`}></span>
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Relevé non effectué dans les délais demandés activée</span>
                    <button 
                      onClick={() => toggleSetting('temp-service-releve')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        anomalySettings['temp-service-releve'] ? 'bg-green-500' : 'bg-gray-300'
                      }`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                        anomalySettings['temp-service-releve'] ? 'translate-x-6' : 'translate-x-1'
                      }`}></span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Température en Livraison */}
              <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Température en Livraison</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Température non satisfaisante activé</span>
                    <button 
                      onClick={() => toggleSetting('temp-livraison-temp')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        anomalySettings['temp-livraison-temp'] ? 'bg-green-500' : 'bg-gray-300'
                      }`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                        anomalySettings['temp-livraison-temp'] ? 'translate-x-6' : 'translate-x-1'
                      }`}></span>
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Relevé non effectué dans les délais demandés activée</span>
                    <button 
                      onClick={() => toggleSetting('temp-livraison-releve')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        anomalySettings['temp-livraison-releve'] ? 'bg-green-500' : 'bg-gray-300'
                      }`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                        anomalySettings['temp-livraison-releve'] ? 'translate-x-6' : 'translate-x-1'
                      }`}></span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Remise en température */}
              <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Remise en température</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Température non satisfaisante activé</span>
                    <button 
                      onClick={() => toggleSetting('remise-temp-temp')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        anomalySettings['remise-temp-temp'] ? 'bg-green-500' : 'bg-gray-300'
                      }`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                        anomalySettings['remise-temp-temp'] ? 'translate-x-6' : 'translate-x-1'
                      }`}></span>
                    </button>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">Relevé non finalisé pour la durée réglementaire activée</span>
                    <button 
                      onClick={() => toggleSetting('remise-temp-releve')}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        anomalySettings['remise-temp-releve'] ? 'bg-green-500' : 'bg-gray-300'
                      }`}
                    >
                      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                        anomalySettings['remise-temp-releve'] ? 'translate-x-6' : 'translate-x-1'
                      }`}></span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Todo list */}
              <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Todo list</h3>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">Relevé non effectué dans les délais demandés activée</span>
                  <button 
                    onClick={() => toggleSetting('todo-list-releve')}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      anomalySettings['todo-list-releve'] ? 'bg-green-500' : 'bg-gray-300'
                    }`}
                  >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm ${
                      anomalySettings['todo-list-releve'] ? 'translate-x-6' : 'translate-x-1'
                    }`}></span>
                  </button>
                </div>
              </div>
            </div>

            {/* Save Button */}
            <div className="mt-6 flex justify-end">
              <button 
                onClick={() => {
                  console.log('Paramètres sauvegardés:', anomalySettings)
                  alert('Paramètres enregistrés avec succès!')
                }}
                className="px-6 py-3 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                Enregistrer les paramètres
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Modal Détails Anomalie */}
      {showDetailsModal && selectedAnomaly && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white z-10">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Détails de l'anomalie</h2>
                <p className="text-sm text-gray-500 mt-1">ID: {selectedAnomaly.id}</p>
              </div>
              <button
                onClick={() => {
                  setShowDetailsModal(false)
                  setSelectedAnomaly(null)
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-semibold text-gray-500">Date</label>
                  <p className="text-lg font-semibold text-gray-900 mt-1">{selectedAnomaly.date}</p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-500">Entreprise</label>
                  <p className="text-lg text-gray-900 mt-1">{selectedAnomaly.entreprise}</p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-500">Module</label>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold bg-blue-100 text-blue-700 mt-1">
                    {selectedAnomaly.module}
                  </span>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-500">Zone</label>
                  <p className="text-lg text-gray-900 mt-1">{selectedAnomaly.zone}</p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-500">Désignation</label>
                  <p className="text-lg font-semibold text-gray-900 mt-1">{selectedAnomaly.designation}</p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-500">État</label>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold border mt-1 ${getStatusBadge(selectedAnomaly.etat)}`}>
                    {getStatusLabel(selectedAnomaly.etat)}
                  </span>
                </div>
              </div>
              
              <div>
                <label className="text-sm font-semibold text-gray-500">Problème</label>
                <p className="text-base text-gray-900 mt-2 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  {selectedAnomaly.probleme}
                </p>
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-500">Actions Correctives</label>
                <p className="text-base text-gray-900 mt-2 p-4 bg-green-50 rounded-lg border border-green-200">
                  {selectedAnomaly.actionsCorrectives || 'Aucune action corrective enregistrée'}
                </p>
              </div>

              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button
                  onClick={() => {
                    handleTraiter(selectedAnomaly.id)
                    setShowDetailsModal(false)
                  }}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Marquer comme {selectedAnomaly.etat === 'non-corrigee' ? 'En cours' : 'Corrigée'}
                </button>
                <button
                  onClick={() => {
                    handleDelete(selectedAnomaly.id)
                    setShowDetailsModal(false)
                  }}
                  className="px-6 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                  Supprimer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Anomalies
