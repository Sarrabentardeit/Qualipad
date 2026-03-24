import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

function Dashboard() {
  const navigate = useNavigate()
  const [selectedPeriod, setSelectedPeriod] = useState('week')

  // Données fictives pour les graphiques (pour présentation)
  const temperatureData = [
    { day: 'Lun', value: 18, min: 16, max: 20 },
    { day: 'Mar', value: 22, min: 20, max: 24 },
    { day: 'Mer', value: 20, min: 18, max: 22 },
    { day: 'Jeu', value: 24, min: 22, max: 26 },
    { day: 'Ven', value: 23, min: 21, max: 25 },
    { day: 'Sam', value: 25, min: 23, max: 27 },
    { day: 'Dim', value: 22, min: 20, max: 24 }
  ]
  
  const activityData = [
    { day: 'Lun', value: 45 },
    { day: 'Mar', value: 52 },
    { day: 'Mer', value: 48 },
    { day: 'Jeu', value: 61 },
    { day: 'Ven', value: 55 },
    { day: 'Sam', value: 67 },
    { day: 'Dim', value: 59 }
  ]
  
  const maxTemp = 30
  const maxActivity = 80

  const metrics = [
    {
      label: 'Conformité',
      value: '98.5%',
      trend: '+2.3%',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-600',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      label: 'Relevés ce mois',
      value: '1,247',
      trend: '+12%',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-600',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      label: 'Alertes actives',
      value: '3',
      trend: '-5',
      bgColor: 'bg-amber-50',
      textColor: 'text-amber-600',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      )
    },
    {
      label: 'Efficacité',
      value: '94.2%',
      trend: '+5.1%',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-600',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    }
  ]

  const quickModules = [
    { name: 'Température', count: 247, icon: '🌡️', color: 'from-blue-500 to-cyan-500', path: '/temp-releve' },
    { name: 'Réception', count: 89, icon: '📦', color: 'from-orange-500 to-red-500', path: '/reception' },
    { name: 'Nettoyage', count: 156, icon: '🧹', color: 'from-green-500 to-emerald-500', path: '/nettoyage' },
    { name: 'Produits', count: 342, icon: '📋', color: 'from-purple-500 to-pink-500', path: '/produits' },
  ]

  const recentTasks = [
    { id: 1, title: 'Relevé température chambre froide', status: 'completed', time: 'Il y a 2h', priority: 'high' },
    { id: 2, title: 'Contrôle réception produits frais', status: 'pending', time: 'Aujourd\'hui 14:00', priority: 'high' },
    { id: 3, title: 'Nettoyage zone de préparation', status: 'in-progress', time: 'En cours', priority: 'medium' },
    { id: 4, title: 'Vérification traçabilité lot #1234', status: 'pending', time: 'Demain 09:00', priority: 'low' },
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-emerald-100 text-emerald-700 border-emerald-200'
      case 'in-progress': return 'bg-blue-100 text-blue-700 border-blue-200'
      case 'pending': return 'bg-amber-100 text-amber-700 border-amber-200'
      default: return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-500'
      case 'medium': return 'bg-yellow-500'
      case 'low': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Tableau de bord</h1>
          <p className="text-sm md:text-base text-gray-500 mt-1">Vue d'ensemble de votre activité qualité</p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-3 md:px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="day">Aujourd'hui</option>
            <option value="week">Cette semaine</option>
            <option value="month">Ce mois</option>
            <option value="year">Cette année</option>
          </select>
          <button className="px-4 md:px-5 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all flex items-center justify-center gap-2 text-sm md:text-base">
            <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span className="hidden sm:inline">Nouveau relevé</span>
            <span className="sm:hidden">Nouveau</span>
          </button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-lg ${metric.bgColor} ${metric.textColor}`}>
                {metric.icon}
              </div>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                metric.trend.startsWith('+') 
                  ? 'bg-emerald-100 text-emerald-700' 
                  : 'bg-red-100 text-red-700'
              }`}>
                {metric.trend}
              </span>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</p>
              <p className="text-sm text-gray-500">{metric.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts and Quick Modules */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Temperature Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Évolution des températures</h2>
              <p className="text-sm text-gray-500 mt-1">7 derniers jours</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                <span className="text-xs text-gray-600">Moyenne</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-blue-200"></div>
                <span className="text-xs text-gray-600">Plage normale</span>
              </div>
            </div>
          </div>
          <div className="relative h-64">
            {/* Lignes de référence */}
            <div className="absolute inset-0 flex flex-col justify-between pb-8">
              {[0, 25, 50, 75, 100].map((percent) => (
                <div key={percent} className="relative border-t border-gray-100">
                  <span className="absolute left-0 -top-3 text-xs text-gray-400">
                    {Math.round((maxTemp * percent) / 100)}°C
                  </span>
                </div>
              ))}
            </div>
            
            {/* Graphique */}
            <div className="absolute inset-0 flex items-end justify-between gap-3 px-2 pb-8">
              {temperatureData.map((data, index) => {
                const height = (data.value / maxTemp) * 100
                const minHeight = (data.min / maxTemp) * 100
                const maxHeight = (data.max / maxTemp) * 100
                
                return (
                  <div key={index} className="flex-1 flex flex-col items-center group relative">
                    {/* Plage normale */}
                    <div
                      className="w-full bg-blue-100 rounded-t opacity-50 group-hover:opacity-70 transition-opacity"
                      style={{ 
                        height: `${maxHeight - minHeight}%`,
                        marginBottom: `${minHeight}%`
                      }}
                    ></div>
                    
                    {/* Barre principale */}
                    <div
                      className="w-full bg-gradient-to-t from-blue-600 via-blue-500 to-blue-400 rounded-t-lg shadow-md hover:shadow-lg transition-all cursor-pointer group-hover:from-blue-700 group-hover:via-blue-600 group-hover:to-blue-500 relative"
                      style={{ height: `${height}%` }}
                    >
                      {/* Valeur au hover */}
                      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs font-semibold px-2 py-1 rounded whitespace-nowrap">
                        {data.value}°C
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 -mb-1">
                          <div className="w-2 h-2 bg-gray-900 transform rotate-45"></div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Jour */}
                    <span className="text-xs font-medium text-gray-600 mt-2">{data.day}</span>
                  </div>
                )
              })}
            </div>
          </div>
          
          {/* Statistiques en bas */}
          <div className="mt-6 pt-4 border-t border-gray-100 grid grid-cols-3 gap-4">
            <div>
              <p className="text-xs text-gray-500 mb-1">Température moyenne</p>
              <p className="text-lg font-bold text-gray-900">22.0°C</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Minimum</p>
              <p className="text-lg font-bold text-gray-900">18°C</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Maximum</p>
              <p className="text-lg font-bold text-gray-900">25°C</p>
            </div>
          </div>
        </div>

        {/* Quick Modules */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Modules rapides</h2>
          <div className="space-y-3">
            {quickModules.map((module, index) => (
              <button
                key={index}
                onClick={() => navigate(module.path)}
                className="w-full p-4 rounded-lg border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all text-left group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${module.color} flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform`}>
                      {module.icon}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{module.name}</p>
                      <p className="text-sm text-gray-500">{module.count} relevés</p>
                    </div>
                  </div>
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-gray-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Activity Chart and Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Chart */}
        <div className="lg:col-span-2 bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Activité quotidienne</h2>
              <p className="text-sm text-gray-500 mt-1">Relevés effectués - 7 derniers jours</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                <span className="text-xs text-gray-600">Relevés</span>
              </div>
            </div>
          </div>
          <div className="relative h-64">
            {/* Lignes de référence */}
            <div className="absolute inset-0 flex flex-col justify-between pb-8">
              {[0, 20, 40, 60, 80].map((value) => (
                <div key={value} className="relative border-t border-gray-100">
                  <span className="absolute left-0 -top-3 text-xs text-gray-400">
                    {value}
                  </span>
                </div>
              ))}
            </div>
            
            {/* Graphique en barres */}
            <div className="absolute inset-0 flex items-end justify-between gap-3 px-2 pb-8">
              {activityData.map((data, index) => {
                const height = (data.value / maxActivity) * 100
                const isHighest = data.value === Math.max(...activityData.map(d => d.value))
                
                return (
                  <div key={index} className="flex-1 flex flex-col items-center group relative">
                    {/* Barre */}
                    <div
                      className={`w-full rounded-t-lg shadow-md hover:shadow-lg transition-all cursor-pointer relative ${
                        isHighest 
                          ? 'bg-gradient-to-t from-purple-600 via-purple-500 to-purple-400' 
                          : 'bg-gradient-to-t from-purple-500 via-purple-400 to-purple-300'
                      } group-hover:from-purple-700 group-hover:via-purple-600 group-hover:to-purple-500`}
                      style={{ height: `${height}%` }}
                    >
                      {/* Badge "Meilleur jour" */}
                      {isHighest && (
                        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                          <span className="bg-purple-600 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
                            Meilleur
                          </span>
                        </div>
                      )}
                      
                      {/* Valeur au hover */}
                      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs font-semibold px-2 py-1 rounded whitespace-nowrap z-10">
                        {data.value} relevés
                        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 -mb-1">
                          <div className="w-2 h-2 bg-gray-900 transform rotate-45"></div>
                        </div>
                      </div>
                    </div>
                    
                    {/* Jour */}
                    <span className="text-xs font-medium text-gray-600 mt-2">{data.day}</span>
                  </div>
                )
              })}
            </div>
          </div>
          
          {/* Statistiques en bas */}
          <div className="mt-6 pt-4 border-t border-gray-100 grid grid-cols-3 gap-4">
            <div>
              <p className="text-xs text-gray-500 mb-1">Total cette semaine</p>
              <p className="text-lg font-bold text-gray-900">
                {activityData.reduce((sum, d) => sum + d.value, 0)} relevés
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Moyenne quotidienne</p>
              <p className="text-lg font-bold text-gray-900">
                {Math.round(activityData.reduce((sum, d) => sum + d.value, 0) / activityData.length)} relevés
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Meilleur jour</p>
              <p className="text-lg font-bold text-gray-900">
                {activityData.find(d => d.value === Math.max(...activityData.map(d => d.value)))?.day} ({Math.max(...activityData.map(d => d.value))})
              </p>
            </div>
          </div>
        </div>

        {/* Recent Tasks */}
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">Tâches récentes</h2>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              Voir tout
            </button>
          </div>
          <div className="space-y-3">
            {recentTasks.map((task) => (
              <div
                key={task.id}
                className="p-4 rounded-lg border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${getPriorityColor(task.priority)}`}></div>
                    <p className="text-sm font-medium text-gray-900">{task.title}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-3">
                  <span className={`text-xs font-medium px-2 py-1 rounded-md border ${getStatusColor(task.status)}`}>
                    {task.status === 'completed' ? 'Terminé' : task.status === 'in-progress' ? 'En cours' : 'En attente'}
                  </span>
                  <span className="text-xs text-gray-500">{task.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* All Modules Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">Tous les modules</h2>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
              Tous
            </button>
            <button className="px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              Favoris
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {[
            { name: 'Réception', icon: '📦', color: 'from-orange-500 to-red-500', path: '/reception' },
            { name: 'Température', icon: '🌡️', color: 'from-blue-500 to-cyan-500', path: '/temp-releve' },
            { name: 'Cuisson', icon: '🔥', color: 'from-red-500 to-orange-500', path: '/cuisson' },
            { name: 'Huile', icon: '🛢️', color: 'from-yellow-500 to-amber-500', path: '/huile' },
            { name: 'Allergènes', icon: '⚠️', color: 'from-amber-500 to-yellow-500', path: '/allergenes' },
            { name: 'Nettoyage', icon: '🧹', color: 'from-green-500 to-emerald-500', path: '/nettoyage' },
            { name: 'Produits', icon: '📋', color: 'from-purple-500 to-pink-500', path: '/produits' },
            { name: 'Analyses', icon: '🔬', color: 'from-cyan-500 to-blue-500', path: '/analyses' },
            { name: 'Service', icon: '🍽️', color: 'from-teal-500 to-cyan-500', path: '/temp-service' },
            { name: 'Livraison', icon: '🚚', color: 'from-indigo-500 to-purple-500', path: '/temp-livraison' },
            { name: 'Documents', icon: '📁', color: 'from-gray-600 to-gray-700', path: '/documents' },
            { name: 'Traçabilité', icon: '📱', color: 'from-violet-500 to-purple-500', path: '/traçabilite' },
            { name: 'Todo', icon: '✅', color: 'from-emerald-500 to-green-500', path: '/todo' },
            { name: 'pH', icon: '🧪', color: 'from-lime-500 to-green-500', path: '/ph' },
            { name: 'Remise Temp', icon: '🌡️', color: 'from-red-600 to-pink-500', path: '/remise-temp' },
            { name: 'QualiTemp', icon: '📡', color: 'from-sky-500 to-blue-500', path: '/qualitemp' },
          ].map((module, index) => (
            <button
              key={index}
              onClick={() => navigate(module.path)}
              className="group relative overflow-hidden bg-white rounded-xl p-5 border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all transform hover:scale-105"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${module.color} opacity-0 group-hover:opacity-5 transition-opacity`}></div>
              <div className="relative text-center">
                <div className={`w-14 h-14 mx-auto mb-3 rounded-xl bg-gradient-to-br ${module.color} flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform`}>
                  {module.icon}
                </div>
                <p className="text-sm font-semibold text-gray-900">{module.name}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard
