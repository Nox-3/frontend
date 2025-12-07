import React, { useState, useEffect } from 'react';
import styles from './BrokerCatalog.module.css';

function BrokerCatalog() {
  const [brokers, setBrokers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchBrokers = async () => {
      try {
        const response = await fetch('/brokers');
        if (!response.ok) {
          throw new Error(`Erro na rede: ${response.statusText}`);
        }
        const data = await response.json();
        setBrokers(data);
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBrokers();
  }, []);

  const filteredBrokers = brokers.filter(broker => 
    (broker.nome_social && broker.nome_social.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (broker.cnpj && broker.cnpj.includes(searchTerm)) ||
    (broker.municipio && broker.municipio.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (loading) {
    return <p className={styles.loading}>Carregando corretoras...</p>;
  }

  if (error) {
    return <p className={styles.error}>Falha ao buscar dados: {error}</p>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Catálogo de Corretoras</h2>
        <input 
          type="text"
          placeholder="Pesquisar por nome, CNPJ ou cidade..."
          className={styles.searchInput}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th style={{ width: '50%' }}>Nome</th>
              <th style={{ width: '25%' }}>CNPJ</th>
              <th style={{ width: '25%' }}>Cidade</th>
            </tr>
          </thead>
          <tbody>
            {filteredBrokers.map((broker) => (
              <tr key={broker.cnpj}>
                <td className={styles.textMain}>{broker.nome_social}</td>
                <td className={`${styles.textGray} ${styles.fontMono}`}>{broker.cnpj}</td>
                <td className={styles.textGray}>{broker.municipio}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default BrokerCatalog;
