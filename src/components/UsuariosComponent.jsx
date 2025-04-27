import React, { useState, useEffect } from 'react';
import { Search, ExternalLink, Code, Users, AlertCircle, Loader } from 'lucide-react';

function UsuariosComponente() {
  const [searchTerm, setSearchTerm] = useState('');
  const [inputValue, setInputValue] = useState('');
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);
  const usersPerPage = 6;

  useEffect(() => {
    if (searchTerm) {
      setLoading(true);
      fetch(`https://api.github.com/search/users?q=${searchTerm}&per_page=100`)
        .then(response => {
          if (!response.ok) {
            throw new Error(`Error en la solicitud: ${response.status}`);
          }
          return response.json();
        })
        .then(data => {
          setUsers(data.items || []);
          setLoading(false);
          setError(null);
          setPage(1);
        })
        .catch(err => {
          setError(err.message);
          setLoading(false);
          setUsers([]);
        });
    } else {
      setUsers([]);
      setError(null);
    }
  }, [searchTerm]);

  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  const handleSearch = () => {
    setSearchTerm(inputValue);
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      handleSearch();
    }
  };

  // Paginación
  const indexOfLastUser = page * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(users.length / usersPerPage);

  const nextPage = () => {
    if (page < totalPages) {
      setPage(page + 1);
    }
  };

  const prevPage = () => {
    if (page > 1) {
      setPage(page - 1);
    }
  };

  return (
    <div className="bg-gradient-to-b from-gray-50 to-gray-100 rounded-xl shadow-lg p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center mb-6 pb-4 border-b border-gray-200">
        <Code className="text-blue-600 mr-3" size={28} />
        <h2 className="text-2xl font-bold text-gray-800">Buscador de Usuarios GitHub</h2>
      </div>

      {/* Search Box */}
      <div className="flex mb-6 bg-white rounded-lg shadow-sm overflow-hidden">
        <input
          type="text"
          className="flex-grow px-4 py-3 outline-none text-gray-400"
          placeholder="Buscar usuarios de GitHub..."
          value={inputValue}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
        />
        <button 
          onClick={handleSearch}
          className="bg-blue-600 hover:bg-blue-700 transition-colors duration-200 text-white px-6 py-3 flex items-center"
        >
          <Search size={18} className="mr-2" /> 
          Buscar
        </button>
      </div>

      {/* Status */}
      {searchTerm && !loading && !error && (
        <div className="flex items-center mb-4 text-gray-600">
          <Users size={16} className="mr-2" />
          <span>{users.length} usuarios encontrados para "{searchTerm}"</span>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="flex flex-col items-center justify-center py-10">
          <div className="animate-spin mb-3">
            <Loader size={36} className="text-blue-600" />
          </div>
          <p className="text-gray-600">Buscando usuarios...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6 flex items-start">
          <AlertCircle className="text-red-500 mr-3 mt-0.5 flex-shrink-0" size={20} />
          <div>
            <p className="text-red-600 font-medium">Error en la búsqueda</p>
            <p className="text-red-500 text-sm">{error}</p>
          </div>
        </div>
      )}

      {/* Results Grid */}
      {!loading && currentUsers.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {currentUsers.map(user => (
            <a 
              key={user.id} 
              href={user.html_url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-white hover:bg-blue-50 rounded-lg p-4 shadow-sm border border-gray-100 transition-all duration-200 transform hover:-translate-y-1 flex items-center"
            >
              <img 
                src={user.avatar_url} 
                alt={user.login} 
                className="w-12 h-12 rounded-full mr-4 border-2 border-gray-100" 
              />
              <div className="flex-grow">
                <p className="font-medium text-gray-800">{user.login}</p>
                <p className="text-xs text-gray-500 flex items-center mt-1">
                  <ExternalLink size={12} className="mr-1" /> Ver perfil
                </p>
              </div>
            </a>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && users.length === 0 && searchTerm && (
        <div className="text-center py-10 text-gray-500">
          <p>No se encontraron usuarios para "{searchTerm}".</p>
          <p className="mt-2 text-sm">Intenta con otro término de búsqueda.</p>
        </div>
      )}

      {/* Pagination */}
      {!loading && users.length > usersPerPage && (
        <div className="flex justify-between items-center mt-6 pt-4 border-t border-gray-200">
          <button 
            onClick={prevPage} 
            disabled={page === 1}
            className={`px-4 py-2 rounded ${page === 1 ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'}`}
          >
            Anterior
          </button>
          <span className="text-gray-600">
            Página {page} de {totalPages}
          </span>
          <button 
            onClick={nextPage} 
            disabled={page === totalPages}
            className={`px-4 py-2 rounded ${page === totalPages ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-gray-200 hover:bg-gray-300 text-gray-700'}`}
          >
            Siguiente
          </button>
        </div>
      )}

      {/* Footer */}
      <div className="mt-8 pt-4 border-t border-gray-200 text-center text-gray-500 text-xs">
        Alimentado por la API pública de GitHub
      </div>
    </div>
  );
}

export default UsuariosComponente;