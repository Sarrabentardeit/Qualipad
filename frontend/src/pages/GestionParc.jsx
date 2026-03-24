import { useState } from 'react'

function GestionParc() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedDevice, setSelectedDevice] = useState(null)
  const [showDetailsModal, setShowDetailsModal] = useState(false)
  const [showEditModal, setShowEditModal] = useState(false)
  const [editingDevice, setEditingDevice] = useState(null)
  const [itemsPerPage, setItemsPerPage] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

  const devices = [
    {
      id: 1,
      uuid: 'af99bc49b08cb49b',
      nom: 'Tablette Chambre Froide 1',
      entreprise: "ALEXANN' - SESSION TEST",
      derniereSync: '04/12/2025 10:39',
      version: '611503',
      status: 'online',
      batterie: 85,
      signal: 'excellent',
      localisation: 'Chambre froide principale',
      dernierReleve: '04/12/2025 10:35',
      totalReleves: 1247
    },
    {
      id: 2,
      uuid: 'b08cb49baf99bc49',
      nom: 'Tablette Zone Préparation',
      entreprise: "ALEXANN' - SESSION TEST",
      derniereSync: '04/12/2025 09:15',
      version: '611503',
      status: 'online',
      batterie: 42,
      signal: 'bon',
      localisation: 'Zone de préparation',
      dernierReleve: '04/12/2025 09:10',
      totalReleves: 892
    },
    {
      id: 3,
      uuid: 'c49baf99b08cb49b',
      nom: 'Tablette Livraison',
      entreprise: "ALEXANN' - SESSION TEST",
      derniereSync: '03/12/2025 16:22',
      version: '611502',
      status: 'offline',
      batterie: 15,
      signal: 'faible',
      localisation: 'Zone de livraison',
      dernierReleve: '03/12/2025 16:20',
      totalReleves: 634
    },
    {
      id: 4,
      uuid: 'd12ef45a67bc8901',
      nom: 'Tablette Cuisine',
      entreprise: "ALEXANN' - SESSION TEST",
      derniereSync: '04/12/2025 11:20',
      version: '611503',
      status: 'online',
      batterie: 92,
      signal: 'excellent',
      localisation: 'Cuisine principale',
      dernierReleve: '04/12/2025 11:15',
      totalReleves: 2156
    },
    {
      id: 5,
      uuid: 'e34fg56h78ij9012',
      nom: 'Tablette Réception',
      entreprise: "ALEXANN' - SESSION TEST",
      derniereSync: '04/12/2025 08:45',
      version: '611503',
      status: 'maintenance',
      batterie: 100,
      signal: 'excellent',
      localisation: 'Zone de réception',
      dernierReleve: '04/12/2025 08:40',
      totalReleves: 987
    },
    {
      id: 6,
      uuid: 'f45gh67i89jk0123',
      nom: 'Tablette Stockage',
      entreprise: "ALEXANN' - SESSION TEST",
      derniereSync: '04/12/2025 07:30',
      version: '611502',
      status: 'online',
      batterie: 68,
      signal: 'moyen',
      localisation: 'Entrepôt',
      dernierReleve: '04/12/2025 07:25',
      totalReleves: 1456
    },
  ]

  const stats = [
    {
      label: 'Total Appareils',
      value: devices.length,
      icon: 'device',
      color: 'blue',
      change: '+2'
    },
    {
      label: 'En ligne',
      value: devices.filter(d => d.status === 'online').length,
      icon: 'online',
      color: 'green',
      change: '+1'
    },
    {
      label: 'Hors ligne',
      value: devices.filter(d => d.status === 'offline').length,
      icon: 'offline',
      color: 'red',
      change: '-1'
    },
    {
      label: 'En maintenance',
      value: devices.filter(d => d.status === 'maintenance').length,
      icon: 'maintenance',
      color: 'amber',
      change: '0'
    }
  ]

  const getStatusBadge = (status) => {
    const badges = {
      online: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      offline: 'bg-red-100 text-red-700 border-red-200',
      maintenance: 'bg-amber-100 text-amber-700 border-amber-200'
    }
    return badges[status] || badges.offline
  }

  const getStatusLabel = (status) => {
    const labels = {
      online: 'En ligne',
      offline: 'Hors ligne',
      maintenance: 'Maintenance'
    }
    return labels[status] || 'Inconnu'
  }

  const getSignalBadge = (signal) => {
    const badges = {
      excellent: 'bg-green-100 text-green-700',
      bon: 'bg-blue-100 text-blue-700',
      moyen: 'bg-yellow-100 text-yellow-700',
      faible: 'bg-red-100 text-red-700'
    }
    return badges[signal] || badges.faible
  }

  const getBatteryColor = (battery) => {
    if (battery >= 60) return 'text-green-600'
    if (battery >= 30) return 'text-yellow-600'
    return 'text-red-600'
  }

  const filteredDevices = devices.filter(device => {
    const matchesSearch = 
      device.uuid.toLowerCase().includes(searchTerm.toLowerCase()) ||
      device.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      device.localisation.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = selectedStatus === 'all' || device.status === selectedStatus
    
    return matchesSearch && matchesStatus
  })

  const totalPages = Math.ceil(filteredDevices.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const paginatedDevices = filteredDevices.slice(startIndex, startIndex + itemsPerPage)

  const handleViewDetails = (device) => {
    setSelectedDevice(device)
    setShowDetailsModal(true)
  }

  const handleSync = (deviceId) => {
    // Logique de synchronisation
    console.log('Synchronisation de l\'appareil:', deviceId)
    alert(`Synchronisation de l'appareil ${deviceId} en cours...`)
  }

  const handleEdit = (device) => {
    setEditingDevice(device)
    setShowEditModal(true)
  }

  const handleSaveEdit = () => {
    // Logique de sauvegarde
    console.log('Sauvegarde des modifications:', editingDevice)
    alert('Modifications sauvegardées avec succès!')
    setShowEditModal(false)
    setEditingDevice(null)
  }

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value)
    setCurrentPage(1) // Réinitialiser à la première page lors de la recherche
  }

  const handleStatusChange = (e) => {
    setSelectedStatus(e.target.value)
    setCurrentPage(1) // Réinitialiser à la première page lors du changement de statut
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
            <svg className="w-6 h-6 md:w-7 md:h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Gestion du parc</h1>
            <p className="text-sm md:text-base text-gray-500 mt-1">Surveillez et gérez tous vos appareils</p>
          </div>
        </div>
        <button className="px-4 md:px-5 py-2 md:py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all flex items-center justify-center gap-2 text-sm md:text-base">
          <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span className="hidden sm:inline">Ajouter un appareil</span>
          <span className="sm:hidden">Ajouter</span>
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
                stat.color === 'blue' ? 'bg-blue-50 text-blue-600' :
                stat.color === 'green' ? 'bg-emerald-50 text-emerald-600' :
                stat.color === 'red' ? 'bg-red-50 text-red-600' :
                'bg-amber-50 text-amber-600'
              }`}>
                {stat.icon === 'device' && (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                )}
                {stat.icon === 'online' && (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
                {stat.icon === 'offline' && (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
                {stat.icon === 'maintenance' && (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                )}
              </div>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                stat.change.startsWith('+') ? 'bg-emerald-100 text-emerald-700' :
                stat.change.startsWith('-') ? 'bg-red-100 text-red-700' :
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

      {/* Filters and Search */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Rechercher par UUID, nom ou localisation..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
            />
          </div>
          <div className="flex gap-3">
            <select
              value={selectedStatus}
              onChange={handleStatusChange}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white"
            >
              <option value="all">Tous les statuts</option>
              <option value="online">En ligne</option>
              <option value="offline">Hors ligne</option>
              <option value="maintenance">Maintenance</option>
            </select>
            <button className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              Filtres
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Cards View */}
      <div className="block md:hidden space-y-4">
        {paginatedDevices.map((device) => (
          <div key={device.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 truncate">{device.nom}</h3>
                <p className="text-xs font-mono text-gray-500 mt-1 truncate">{device.uuid}</p>
                <p className="text-xs text-gray-400 mt-1">{device.localisation}</p>
              </div>
              <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border flex-shrink-0 ml-2 ${getStatusBadge(device.status)}`}>
                <span className={`w-1.5 h-1.5 rounded-full mr-2 ${
                  device.status === 'online' ? 'bg-emerald-500' :
                  device.status === 'offline' ? 'bg-red-500' :
                  'bg-amber-500'
                }`}></span>
                {getStatusLabel(device.status)}
              </span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">Batterie</span>
                <div className="flex items-center gap-2">
                  <div className="w-20 bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${getBatteryColor(device.batterie)}`}
                      style={{ width: `${device.batterie}%` }}
                    ></div>
                  </div>
                  <span className={`text-xs font-medium ${getBatteryColor(device.batterie)}`}>
                    {device.batterie}%
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">Signal</span>
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold ${getSignalBadge(device.signal)}`}>
                  {device.signal === 'excellent' && '📶 Excellent'}
                  {device.signal === 'bon' && '📶 Bon'}
                  {device.signal === 'moyen' && '📶 Moyen'}
                  {device.signal === 'faible' && '📶 Faible'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-500">Version</span>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-gray-900">{device.version}</span>
                  {device.version === '611503' && (
                    <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded">Dernière</span>
                  )}
                </div>
              </div>
              <div className="pt-2 border-t border-gray-100">
                <p className="text-xs text-gray-500">Dernière sync: {device.derniereSync}</p>
                <p className="text-xs text-gray-400 mt-1">Dernier relevé: {device.dernierReleve}</p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 mt-4 pt-4 border-t border-gray-100">
              <button
                onClick={() => handleViewDetails(device)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="Voir les détails"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </button>
              <button
                onClick={() => handleSync(device.id)}
                className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                title="Synchroniser"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </button>
              <button
                onClick={() => handleEdit(device)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="Modifier"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
            </div>
          </div>
        ))}
        
        {/* Pagination - Mobile */}
        <div className="bg-gray-50 px-4 py-4 rounded-xl border border-gray-200 flex flex-col items-center justify-between gap-4">
          <div className="flex items-center space-x-2 w-full justify-center">
            <span className="text-sm text-gray-600">Éléments par page</span>
            <select
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value))
                setCurrentPage(1)
              }}
              className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>
          <div className="flex items-center space-x-4 w-full justify-between">
            <span className="text-sm text-gray-600">
              {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredDevices.length)} sur {filteredDevices.length}
            </span>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="p-2 text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg hover:bg-gray-100 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <span className="text-sm text-gray-600">
                {currentPage}/{totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="p-2 text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg hover:bg-gray-100 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Appareil</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Statut</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Batterie</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Signal</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Dernière sync</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Version</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {paginatedDevices.map((device) => (
                <tr key={device.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-semibold text-gray-900">{device.nom}</div>
                      <div className="text-xs font-mono text-gray-500 mt-1">{device.uuid}</div>
                      <div className="text-xs text-gray-400 mt-1">{device.localisation}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(device.status)}`}>
                      <span className={`w-1.5 h-1.5 rounded-full mr-2 ${
                        device.status === 'online' ? 'bg-emerald-500' :
                        device.status === 'offline' ? 'bg-red-500' :
                        'bg-amber-500'
                      }`}></span>
                      {getStatusLabel(device.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-200 rounded-full h-2 w-24">
                        <div
                          className={`h-2 rounded-full ${getBatteryColor(device.batterie)}`}
                          style={{ width: `${device.batterie}%`, backgroundColor: device.batterie >= 60 ? '#10b981' : device.batterie >= 30 ? '#eab308' : '#ef4444' }}
                        ></div>
                      </div>
                      <span className={`text-sm font-medium ${getBatteryColor(device.batterie)}`}>
                        {device.batterie}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${getSignalBadge(device.signal)}`}>
                      {device.signal === 'excellent' && '📶 Excellent'}
                      {device.signal === 'bon' && '📶 Bon'}
                      {device.signal === 'moyen' && '📶 Moyen'}
                      {device.signal === 'faible' && '📶 Faible'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{device.derniereSync}</div>
                    <div className="text-xs text-gray-400 mt-1">Dernier relevé: {device.dernierReleve}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-mono text-gray-900">{device.version}</span>
                      {device.version === '611503' && (
                        <span className="px-2 py-0.5 bg-green-100 text-green-700 text-xs font-semibold rounded">Dernière</span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleViewDetails(device)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Voir les détails"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleSync(device.id)}
                        className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                        title="Synchroniser"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                      </button>
                      <button
                        onClick={() => handleEdit(device)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Modifier"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination - Desktop */}
        <div className="bg-gray-50 px-4 md:px-6 py-4 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">Éléments par page</span>
            <select
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value))
                setCurrentPage(1)
              }}
              className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">
              {startIndex + 1}-{Math.min(startIndex + itemsPerPage, filteredDevices.length)} sur {filteredDevices.length}
            </span>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                className="p-2 text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg hover:bg-gray-100 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <span className="text-sm text-gray-600">
                Page {currentPage} sur {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages}
                className="p-2 text-gray-400 hover:text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg hover:bg-gray-100 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Détails */}
      {showDetailsModal && selectedDevice && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 md:p-4">
          <div className="bg-white rounded-xl md:rounded-2xl shadow-2xl max-w-2xl w-full max-h-[95vh] md:max-h-[90vh] overflow-y-auto">
            <div className="p-4 md:p-6 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white z-10">
              <h2 className="text-xl md:text-2xl font-bold text-gray-900">Détails de l'appareil</h2>
              <button
                onClick={() => setShowDetailsModal(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-semibold text-gray-500">Nom</label>
                  <p className="text-lg font-semibold text-gray-900 mt-1">{selectedDevice.nom}</p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-500">UUID</label>
                  <p className="text-sm font-mono text-gray-900 mt-1">{selectedDevice.uuid}</p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-500">Localisation</label>
                  <p className="text-lg text-gray-900 mt-1">{selectedDevice.localisation}</p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-500">Entreprise</label>
                  <p className="text-lg text-gray-900 mt-1">{selectedDevice.entreprise}</p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-500">Statut</label>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold border mt-1 ${getStatusBadge(selectedDevice.status)}`}>
                    {getStatusLabel(selectedDevice.status)}
                  </span>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-500">Version</label>
                  <p className="text-lg font-mono text-gray-900 mt-1">{selectedDevice.version}</p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-500">Batterie</label>
                  <div className="mt-2">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 bg-gray-200 rounded-full h-3">
                        <div
                          className={`h-3 rounded-full`}
                          style={{ 
                            width: `${selectedDevice.batterie}%`,
                            backgroundColor: selectedDevice.batterie >= 60 ? '#10b981' : selectedDevice.batterie >= 30 ? '#eab308' : '#ef4444'
                          }}
                        ></div>
                      </div>
                      <span className={`text-lg font-bold ${getBatteryColor(selectedDevice.batterie)}`}>
                        {selectedDevice.batterie}%
                      </span>
                    </div>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-500">Signal</label>
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold mt-1 ${getSignalBadge(selectedDevice.signal)}`}>
                    {selectedDevice.signal}
                  </span>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-500">Dernière synchronisation</label>
                  <p className="text-lg text-gray-900 mt-1">{selectedDevice.derniereSync}</p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-500">Dernier relevé</label>
                  <p className="text-lg text-gray-900 mt-1">{selectedDevice.dernierReleve}</p>
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-500">Total relevés</label>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{selectedDevice.totalReleves.toLocaleString()}</p>
                </div>
              </div>
              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button
                  onClick={() => handleSync(selectedDevice.id)}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Synchroniser maintenant
                </button>
                <button
                  onClick={() => {
                    setShowDetailsModal(false)
                    handleEdit(selectedDevice)
                  }}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Modifier
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Édition */}
      {showEditModal && editingDevice && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Modifier l'appareil</h2>
              <button
                onClick={() => {
                  setShowEditModal(false)
                  setEditingDevice(null)
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Nom de l'appareil</label>
                  <input
                    type="text"
                    defaultValue={editingDevice.nom}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Localisation</label>
                  <input
                    type="text"
                    defaultValue={editingDevice.localisation}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Statut</label>
                  <select
                    defaultValue={editingDevice.status}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white"
                  >
                    <option value="online">En ligne</option>
                    <option value="offline">Hors ligne</option>
                    <option value="maintenance">Maintenance</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Version</label>
                  <input
                    type="text"
                    defaultValue={editingDevice.version}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none font-mono"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">UUID</label>
                  <input
                    type="text"
                    defaultValue={editingDevice.uuid}
                    disabled
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 font-mono text-gray-500 cursor-not-allowed"
                  />
                  <p className="text-xs text-gray-400 mt-1">L'UUID ne peut pas être modifié</p>
                </div>
              </div>
              <div className="flex gap-3 pt-4 border-t border-gray-200">
                <button
                  onClick={handleSaveEdit}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Enregistrer les modifications
                </button>
                <button
                  onClick={() => {
                    setShowEditModal(false)
                    setEditingDevice(null)
                  }}
                  className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                >
                  Annuler
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default GestionParc
