import React, { useState } from 'react';
import styles from './ZipCodeSearcher.module.css';

function ZipCodeSearcher() {
  const [zipCode, setZipCode] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!zipCode) return;

    setLoading(true);
    setError(null);
    setResult(null);

    const cleanedZipCode = zipCode.replace(/\D/g, '');

    try {
      const response = await fetch(`/cep/${cleanedZipCode}`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'CEP não encontrado ou inválido.');
      }
      
      setResult(data);
    } catch (e) {
      setError(e.message || 'Falha ao conectar com a API.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Buscador de CEP</h2>
      <form onSubmit={handleSearch} className={styles.form}>
        <input 
          type="text" 
          value={zipCode}
          onChange={(e) => setZipCode(e.target.value)}
          placeholder="Digite o CEP (somente números)"
          className={styles.searchInput}
        />
        <button 
          type="submit" 
          className={styles.searchButton}
          disabled={loading}
        >
          {loading ? 'Buscando...' : 'Buscar'}
        </button>
      </form>

      {error && <p className={styles.error}>{error}</p>}

      {result && (
        <div className={styles.resultContainer}>
          <h3 className={styles.resultTitle}>Resultado para: {result.cep}</h3>
          <div className={styles.resultGrid}>
            <div><strong>Rua:</strong> {result.street}</div>
            <div><strong>Bairro:</strong> {result.neighborhood}</div>
            <div><strong>Cidade:</strong> {result.city}</div>
            <div><strong>Estado:</strong> {result.state}</div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ZipCodeSearcher;
