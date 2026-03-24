// Gestion du stockage des utilisateurs dans localStorage

const STORAGE_KEY = 'alexanpad_users'
const NEXT_ID_KEY = 'alexanpad_next_user_id'

// Récupérer tous les utilisateurs
export const getUsers = () => {
  try {
    const usersJson = localStorage.getItem(STORAGE_KEY)
    if (usersJson) {
      return JSON.parse(usersJson)
    }
    return null
  } catch (error) {
    console.error('Erreur lors de la récupération des utilisateurs:', error)
    return null
  }
}

// Sauvegarder tous les utilisateurs
export const saveUsers = (users) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users))
    return true
  } catch (error) {
    console.error('Erreur lors de la sauvegarde des utilisateurs:', error)
    return false
  }
}

// Ajouter un nouvel utilisateur
export const addUser = (user) => {
  const users = getUsers() || []
  const nextId = getNextUserId()
  
  const newUser = {
    ...user,
    id: nextId,
    email: user.email || `${user.identifiant}@example.com`
  }
  
  users.push(newUser)
  saveUsers(users)
  incrementNextUserId()
  
  return newUser
}

// Mettre à jour un utilisateur
export const updateUser = (userId, updatedUser) => {
  const users = getUsers() || []
  const index = users.findIndex(u => u.id === userId)
  
  if (index !== -1) {
    users[index] = { ...users[index], ...updatedUser }
    saveUsers(users)
    return true
  }
  
  return false
}

// Supprimer un utilisateur
export const deleteUser = (userId) => {
  const users = getUsers() || []
  const filteredUsers = users.filter(u => u.id !== userId)
  saveUsers(filteredUsers)
  return true
}

// Obtenir le prochain ID disponible
const getNextUserId = () => {
  const nextId = localStorage.getItem(NEXT_ID_KEY)
  return nextId ? parseInt(nextId) : 4 // Commence à 4 car on a déjà 3 utilisateurs par défaut
}

// Incrémenter le prochain ID
const incrementNextUserId = () => {
  const currentId = getNextUserId()
  localStorage.setItem(NEXT_ID_KEY, (currentId + 1).toString())
}

// Initialiser les utilisateurs par défaut si nécessaire
export const initializeDefaultUsers = () => {
  const existingUsers = getUsers()
  if (existingUsers && existingUsers.length > 0) {
    return existingUsers
  }

  const allModules = [
    'dashboard', 'reception', 'temp-releve', 'temp-service', 'temp-livraison',
    'cuisson', 'huile', 'nettoyage', 'produits', 'allergenes', 'analyses',
    'traçabilite', 'documents', 'ph', 'gestion-parc', 'utilisateurs',
    'etablissements', 'anomalies', 'rappels'
  ]

  const defaultUsers = [
    {
      id: 1,
      nom: 'Manager',
      prenom: '',
      identifiant: 'Manager',
      poste: '',
      niveau: 'Client',
      rang: 'Utilisateur',
      actif: false,
      permissions: ['dashboard', 'reception', 'temp-releve', 'produits'],
      email: 'manager@example.com'
    },
    {
      id: 2,
      nom: 'AlexannTest',
      prenom: 'Alexann',
      identifiant: 'alexanntest',
      poste: 'néant',
      niveau: 'Client',
      rang: 'Administrateur',
      actif: true,
      permissions: allModules,
      email: 'alexanntest@example.com'
    },
    {
      id: 3,
      nom: 'Chef Cuisine',
      prenom: 'Jean',
      identifiant: 'chef.cuisine',
      poste: 'Chef de cuisine',
      niveau: 'Client',
      rang: 'Utilisateur',
      actif: true,
      permissions: ['dashboard', 'temp-service', 'cuisson', 'nettoyage', 'produits'],
      email: 'chef.cuisine@example.com'
    },
  ]

  saveUsers(defaultUsers)
  localStorage.setItem(NEXT_ID_KEY, '4')
  
  return defaultUsers
}


