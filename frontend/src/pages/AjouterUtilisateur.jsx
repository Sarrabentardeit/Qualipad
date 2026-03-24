import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { addUser } from '../utils/userStorage'

function AjouterUtilisateur() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    niveau: '',
    rang: '',
    langue: 'FR',
    nom: '',
    prenom: '',
    poste: '',
    identifiant: '',
    motDePasse: '',
    repeterMotDePasse: '',
    etat: true,
    telephone: '',
    fax: '',
    email: 'AlexannTest',
    permissions: ['dashboard', 'reception', 'temp-releve'] // Permissions par défaut
  })
  const [errors, setErrors] = useState({})
  const [showPermissions, setShowPermissions] = useState(false)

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

  const handleTogglePermission = (moduleId) => {
    setFormData(prev => ({
      ...prev,
      permissions: prev.permissions.includes(moduleId)
        ? prev.permissions.filter(p => p !== moduleId)
        : [...prev.permissions, moduleId]
    }))
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return re.test(email)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = {}

    if (!validateEmail(formData.email)) {
      newErrors.email = 'Veuillez entrer une adresse email valide'
    }

    if (formData.motDePasse !== formData.repeterMotDePasse) {
      newErrors.repeterMotDePasse = 'Les mots de passe ne correspondent pas'
    }

    if (!formData.identifiant || formData.identifiant.trim() === '') {
      newErrors.identifiant = 'L\'identifiant est requis'
    }

    if (!formData.nom || formData.nom.trim() === '') {
      newErrors.nom = 'Le nom est requis'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    // Créer l'objet utilisateur
    const newUser = {
      nom: formData.nom,
      prenom: formData.prenom || '',
      identifiant: formData.identifiant,
      poste: formData.poste || '',
      niveau: formData.niveau || 'Client',
      rang: formData.rang || 'Utilisateur',
      actif: formData.etat,
      permissions: formData.permissions || [],
      email: formData.email,
      telephone: formData.telephone || '',
      fax: formData.fax || '',
      langue: formData.langue || 'FR'
    }

    // Sauvegarder dans localStorage
    addUser(newUser)

    // Afficher un message de succès
    alert('Utilisateur ajouté avec succès!')
    
    // Rediriger vers la liste des utilisateurs
    navigate('/utilisateurs')
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate('/utilisateurs')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-3xl font-bold text-gray-900">Ajouter un utilisateur</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Profil */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  1
                </div>
                <h2 className="text-xl font-bold text-gray-900">Profil</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Niveau</label>
                  <div className="relative">
                    <select
                      name="niveau"
                      value={formData.niveau}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none appearance-none bg-white"
                    >
                      <option value="">Sélectionner</option>
                      <option value="Client">Client</option>
                      <option value="Admin">Admin</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Rang</label>
                  <div className="relative">
                    <select
                      name="rang"
                      value={formData.rang}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none appearance-none bg-white"
                    >
                      <option value="">Sélectionner</option>
                      <option value="Utilisateur">Utilisateur</option>
                      <option value="Administrateur">Administrateur</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Langue</label>
                  <div className="relative">
                    <select
                      name="langue"
                      value={formData.langue}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none appearance-none bg-white"
                    >
                      <option value="FR">FR</option>
                      <option value="EN">EN</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Nom</label>
                  <input
                    type="text"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Prénom</label>
                  <input
                    type="text"
                    name="prenom"
                    value={formData.prenom}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Poste</label>
                  <input
                    type="text"
                    name="poste"
                    value={formData.poste}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  className="flex items-center space-x-2 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all text-gray-600 hover:text-blue-600"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  <span className="font-semibold">Choisir une image</span>
                </button>
              </div>
            </div>

            {/* Connexion Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Connexion</h2>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Identifiant <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="identifiant"
                    value={formData.identifiant}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Mot de passe <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    name="motDePasse"
                    value={formData.motDePasse}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Répéter le mot de passe <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="password"
                    name="repeterMotDePasse"
                    value={formData.repeterMotDePasse}
                    onChange={handleChange}
                    required
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all ${
                      errors.repeterMotDePasse ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.repeterMotDePasse && (
                    <p className="mt-1 text-sm text-red-500">{errors.repeterMotDePasse}</p>
                  )}
                </div>

                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-gray-700">Etat</label>
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, etat: !prev.etat }))}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                      formData.etat ? 'bg-green-500' : 'bg-gray-300'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                        formData.etat ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Contact Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Contact</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Téléphone</label>
                  <input
                    type="tel"
                    name="telephone"
                    value={formData.telephone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Fax</label>
                  <input
                    type="tel"
                    name="fax"
                    value={formData.fax}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all ${
                      errors.email ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Permissions Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Permissions</h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Sélectionnez les fonctionnalités accessibles à cet utilisateur ({formData.permissions.length} / {allModules.length} sélectionnées)
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, permissions: allModules.map(m => m.id) }))}
                    className="px-3 py-1.5 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 transition-colors"
                  >
                    Tout
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, permissions: [] }))}
                    className="px-3 py-1.5 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700 transition-colors"
                  >
                    Rien
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, permissions: ['dashboard', 'reception', 'temp-releve', 'produits'] }))}
                    className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-sm font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Base
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-96 overflow-y-auto p-2">
                {allModules.map((module) => {
                  const hasPermission = formData.permissions.includes(module.id)
                  return (
                    <label
                      key={module.id}
                      className={`flex items-center p-3 rounded-lg border-2 cursor-pointer transition-all ${
                        hasPermission
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 bg-white hover:border-gray-300'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={hasPermission}
                        onChange={() => handleTogglePermission(module.id)}
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <div className="ml-3 flex items-center flex-1">
                        <span className="text-xl mr-2">{module.icon}</span>
                        <span className={`text-sm font-medium ${hasPermission ? 'text-gray-900' : 'text-gray-600'}`}>
                          {module.name}
                        </span>
                      </div>
                    </label>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right Column - Steps */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-6">
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    2
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Etablissement(s)</h3>
                    <p className="text-sm text-gray-500">Étape suivante</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-center">
          <button
            type="submit"
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-lg font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center space-x-2"
          >
            <span>Continuer</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  )
}

export default AjouterUtilisateur

