import React, { useState } from 'react';
import styles from './App.module.css';
import BrokerCatalog from './components/BrokerCatalog';
import ZipCodeSearcher from './components/ZipCodeSearcher';

function App() {
  const [activeTab, setActiveTab] = useState('brokers');

  return (
    <div className={styles.app}>
      <div className={styles.container}>
        
        <header className={styles.header}>
          <h1 className={styles.title}>BrazilAPI Explorer</h1>
          <p className={styles.subtitle}>Consulte Corretoras e CEPs de forma fácil</p>
        </header>

        <div className={styles.navContainer}>
          <div className={styles.nav}>
            <nav>
              <button
                onClick={() => setActiveTab('brokers')}
                className={activeTab === 'brokers' ? styles.active : ''}
              >
                Catálogo de Corretoras
              </button>
              <button
                onClick={() => setActiveTab('cep')}
                className={activeTab === 'cep' ? styles.active : ''}
              >
                Buscador de CEP
              </button>
              <a 
                href="http://localhost:1880" 
                target="_blank" 
                rel="noopener noreferrer"
                className={styles.nodeRedLink}
              >
                Abrir Node-RED
              </a>
            </nav>
          </div>

          <main className={styles.main}>
            {activeTab === 'brokers' && <BrokerCatalog />}
            {activeTab === 'cep' && <ZipCodeSearcher />}
          </main>
        </div>

        <footer className={styles.footer}>
          <p>Desenvolvido com Node-RED e React</p>
        </footer>

      </div>
    </div>
  );
}

export default App;
