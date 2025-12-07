@echo off

REM Define o título da janela do terminal
TITLE Gerenciador de Projeto

ECHO Iniciando o Back-end (Node-RED)...
REM Abre um novo terminal, navega até a pasta raiz e executa 'npm start'
START "Node-RED Backend" /D "%~dp0" cmd /k "npm start"

ECHO Iniciando o Front-end (React)...
REM Abre um segundo terminal, navega até a pasta 'frontend' e executa 'npm start'
START "React Frontend" /D "%~dp0frontend" cmd /k "npm start"

ECHO Ambos os servidores foram iniciados em novas janelas.
