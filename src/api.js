// src/services/api.js

const BASE_URL = 'https://pokeapi.co/api/v2';

// Récupère la liste des Pokémon
export const getPokemonList = async (limit = 151) => {
  try {
    const response = await fetch(`${BASE_URL}/pokemon?limit=${limit}`);
    const data = await response.json();
    
    // Pour chaque Pokémon, on récupère aussi ses détails (pour avoir l'image et les types)
    const pokemonDetails = await Promise.all(
      data.results.map(async (pokemon) => {
        const details = await getPokemonDetails(pokemon.url);
        return details;
      })
    );
    
    return pokemonDetails;
  } catch (error) {
    console.error('Erreur lors de la récupération des Pokémon:', error);
    throw error;
  }
};

// Récupère les détails d'un Pokémon spécifique
export const getPokemonDetails = async (url) => {
  try {
    const response = await fetch(url);
    const data = await response.json();
    
    return {
      id: data.id,
      name: data.name,
      image: data.sprites.other['official-artwork'].front_default,
      types: data.types.map(type => type.type.name),
      height: data.height,
      weight: data.weight,
      stats: data.stats.map(stat => ({
        name: stat.stat.name,
        value: stat.base_stat
      }))
    };
  } catch (error) {
    console.error('Erreur lors de la récupération des détails:', error);
    throw error;
  }
};

// Récupère un Pokémon par son ID
export const getPokemonById = async (id) => {
  try {
    const url = `${BASE_URL}/pokemon/${id}`;
    return await getPokemonDetails(url);
  } catch (error) {
    console.error('Erreur lors de la récupération du Pokémon:', error);
    throw error;
  }
};