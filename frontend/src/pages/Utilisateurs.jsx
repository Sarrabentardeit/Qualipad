import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getUsers, initializeDefaultUsers, updateUser as saveUserUpdate } from '../utils/userStorage'

function Utilisateurs() {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedUser, setSelectedUser] = useState(null)
  const [showPermissionsModal, setShowPermissionsModal] = useState(false)

  // Liste de toutes les fonctionnalités disponibles
  const allModules = [
    { id: 'dashboard', name: 'Tableau de bord', icon: '📊' },
    { id: 'reception', name: 'Contrôle Réception', icon: '📦' },
    { id: 'temp-releve', name: 'Relevé de température', icon: '🌡️' },
    { id: 'temp-service', name: 'Température en service', icon: '🍽️' },
    { id: 'temp-livraison', name: 'Température en livraison', icon: '🚚' },
    { id: 'cuisson', name: 'Cuisson, Refroidissement', icon: '🔥' },
    { id: 'huile', name: 'Changement d\'huile', icon: '🛢️' },
    { id: 'nettoyage', name: 'Nettoyage et désinfection', icon: '🧹' },
    { id: 'produits', name: 'Mes produits', icon: '📋' },
    { id: 'allergenes', name: 'Allergènes', icon: '⚠️' },
    { id: 'analyses', name: 'Résultats d\'analyses', icon: '🔬' },
    { id: 'traçabilite', name: 'Traçabilité des produits', icon: '📱' },
    { id: 'documents', name: 'Gestion documentaire', icon: '📁' },
    { id: 'ph', name: 'Relevé Ph', icon: '🧪' },
    { id: 'gestion-parc', name: 'Gestion du parc', icon: '📱' },
    { id: 'utilisateurs', name: 'Utilisateurs', icon: '👥' },
    { id: 'etablissements', name: 'Établissements', icon: '🏢' },
    { id: 'anomalies', name: 'Anomalies', icon: '🚨' },
    { id: 'rappels', name: 'Rappels', icon: '📅' },
  ]

  // Charger les utilisateurs depuis localStorage
  const [usersState, setUsersState] = useState(() => {
    const users = getUsers()
    if (!users || users.length === 0) {
      return initializeDefaultUsers()
    }
    return users
  })

  // Recharger les utilisateurs quand on revient sur la page
  useEffect(() => {
    const loadUsers = () => {
      const users = getUsers()
      if (users && users.length > 0) {
        setUsersState(users)
      } else {
        setUsersState(initializeDefaultUsers())
      }
    }
    
    loadUsers()
    
    // Écouter les changements dans localStorage (pour la synchronisation entre onglets)
    const handleStorageChange = (e) => {
      if (e.key === 'alexanpad_users') {
        loadUsers()
      }
    }
    
    window.addEventListener('storage', handleStorageChange)
    
    return () => {
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [])

  // Recharger aussi quand on revient sur la page (focus)
  useEffect(() => {
    const handleFocus = () => {
      const users = getUsers()
      if (users && users.length > 0) {
        setUsersState(users)
      }
    }
    
    window.addEventListener('focus', handleFocus)
    
    return () => {
      window.removeEventListener('focus', handleFocus)
    }
  }, [])

  const filteredUsers = usersState.filter(user =>
    user.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.identifiant.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleOpenPermissions = (user) => {
    setSelectedUser(user)
    setShowPermissionsModal(true)
  }

  const handleTogglePermission = (moduleId) => {
    if (!selectedUser) return

    const updatedPermissions = selectedUser.permissions.includes(moduleId)
      ? selectedUser.permissions.filter(p => p !== moduleId)
      : [...selectedUser.permissions, moduleId]

    setSelectedUser({
      ...selectedUser,
      permissions: updatedPermissions
    })
  }

  const handleSavePermissions = () => {
    if (!selectedUser) return

    // Sauvegarder dans localStorage
    saveUserUpdate(selectedUser.id, selectedUser)

    // Mettre à jour l'état local
    setUsersState(prevUsers =>
      prevUsers.map(user =>
        user.id === selectedUser.id ? selectedUser : user
      )
    )

    alert('Permissions mises à jour avec succès!')
    setShowPermissionsModal(false)
    setSelectedUser(null)
  }

  const getPermissionCount = (user) => {
    return user.permissions.length
  }

  const getPermissionBadge = (count, total) => {
    const percentage = (count / total) * 100
    if (percentage === 100) return 'bg-green-100 text-green-700'
    if (percentage >= 50) return 'bg-blue-100 text-blue-700'
    if (percentage > 0) return 'bg-yellow-100 text-yellow-700'
    return 'bg-gray-100 text-gray-700'
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Utilisateurs</h1>
            <p className="text-gray-500 mt-1">Gérez les utilisateurs et leurs permissions</p>
          </div>
        </div>
        <button
          onClick={() => navigate('/utilisateurs/ajouter')}
          className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          <span>Ajouter un utilisateur</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input
            type="text"
            placeholder="Rechercher un utilisateur"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Utilisateur</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Identifiant</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Poste</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Niveau</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Rang</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Permissions</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actif</th>
                <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{user.nom} {user.prenom}</div>
                      <div className="text-xs text-gray-500">{user.email || `${user.identifiant}@example.com`}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{user.identifiant}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">{user.poste || '-'}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-3 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                      {user.niveau}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-3 py-1 text-xs font-semibold rounded-full bg-purple-100 text-purple-800">
                      {user.rang}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button
                      onClick={() => handleOpenPermissions(user)}
                      className={`px-3 py-1 text-xs font-semibold rounded-full border ${getPermissionBadge(getPermissionCount(user), allModules.length)} hover:opacity-80 transition-opacity`}
                    >
                      {getPermissionCount(user)} / {allModules.length} modules
                    </button>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {user.actif ? (
                      <div className="flex items-center justify-center w-6 h-6 bg-green-100 rounded-full">
                        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center w-6 h-6 bg-red-100 rounded-full">
                        <svg className="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleOpenPermissions(user)}
                        className="p-2 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors"
                        title="Gérer les permissions"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </button>
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Modifier">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Supprimer">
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
            <span className="text-sm text-gray-600">Eléments par page</span>
            <select className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none">
              <option>10</option>
              <option>25</option>
              <option>50</option>
            </select>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">1 - {filteredUsers.length} sur {filteredUsers.length}</span>
          </div>
        </div>
      </div>

      {/* Modal Gestion des Permissions */}
      {showPermissionsModal && selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200 flex items-center justify-between sticky top-0 bg-white z-10">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Gestion des permissions</h2>
                <p className="text-sm text-gray-500 mt-1">
                  {selectedUser.nom} {selectedUser.prenom} ({selectedUser.identifiant})
                </p>
              </div>
              <button
                onClick={() => {
                  setShowPermissionsModal(false)
                  setSelectedUser(null)
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-6">
              {/* Statistiques */}
              <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Permissions accordées</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">
                      {selectedUser.permissions.length} / {allModules.length}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Pourcentage</p>
                    <p className="text-3xl font-bold text-gray-900 mt-1">
                      {Math.round((selectedUser.permissions.length / allModules.length) * 100)}%
                    </p>
                  </div>
                </div>
              </div>

              {/* Actions rapides */}
              <div className="mb-6 flex gap-2">
                <button
                  onClick={() => {
                    setSelectedUser({
                      ...selectedUser,
                      permissions: allModules.map(m => m.id)
                    })
                  }}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors text-sm"
                >
                  Tout sélectionner
                </button>
                <button
                  onClick={() => {
                    setSelectedUser({
                      ...selectedUser,
                      permissions: []
                    })
                  }}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors text-sm"
                >
                  Tout désélectionner
                </button>
                <button
                  onClick={() => {
                    setSelectedUser({
                      ...selectedUser,
                      permissions: ['dashboard', 'reception', 'temp-releve', 'produits']
                    })
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors text-sm"
                >
                  Permissions de base
                </button>
              </div>

              {/* Liste des modules */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {allModules.map((module) => {
                  const hasPermission = selectedUser.permissions.includes(module.id)
                  return (
                    <label
                      key={module.id}
                      className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        hasPermission
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 bg-white hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={hasPermission}
                        onChange={() => handleTogglePermission(module.id)}
                        className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <div className="ml-3 flex items-center flex-1">
                        <span className="text-2xl mr-3">{module.icon}</span>
                        <span className={`font-medium ${hasPermission ? 'text-gray-900' : 'text-gray-600'}`}>
                          {module.name}
                        </span>
                      </div>
                      {hasPermission && (
                        <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </label>
                  )
                })}
              </div>

              {/* Boutons d'action */}
              <div className="flex gap-3 mt-6 pt-6 border-t border-gray-200">
                <button
                  onClick={handleSavePermissions}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                >
                  Enregistrer les permissions
                </button>
                <button
                  onClick={() => {
                    setShowPermissionsModal(false)
                    setSelectedUser(null)
                  }}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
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

export default Utilisateurs
