# Capítulo Nós 📱

Aplicativo mobile Android desenvolvido em **React Native e Expo** para apresentação de linhas do tempo interativas, com reprodução de áudio integrada ao ciclo de vida do sistema operacional, contador dinâmico em tempo real e empacotamento standalone offline via **EAS Build**.

> **Nota de privacidade:** Este repositório contém a arquitetura, os componentes e os scripts de automação do projeto com dados e mídias demonstrativas sanitizadas.

## 🎯 Problema e Objetivo

Criar uma experiência mobile fluida, responsiva e **100% offline** capaz de carregar dezenas de registros visuais e trilha sonora sem depender de servidores externos, mantendo baixo consumo de memória e instalação direta via `.apk` no Android.

## ⚙️ Arquitetura e Decisões Técnicas

- **Interface e Performance (`FlatList` + `Modal`):** Renderização virtualizada da linha do tempo com visualização ampliada sob demanda e navegação rápida de retorno ao topo.
- **Gestão de Áudio e Ciclo de Vida (`expo-audio` + `AppState`):** Reprodução contínua com controle manual e listener de estado do sistema operacional, pausando o áudio automaticamente ao minimizar o app ou bloquear a tela e respeitando a escolha do usuário ao retornar.
- **Pipeline de Automação de Mídia (PowerShell + `System.Drawing`):** Script desenvolvido para processar lotes de imagens brutas, corrigir orientação via metadados EXIF (`0x0112`), padronizar resolução (960px de largura), otimizar compressão JPEG, gerar ícones adaptativos (`1024x1024`) e construir automaticamente o módulo de dados em JavaScript.
- **Build Standalone (`EAS Build`):** Configuração de `eas.json` (perfil `preview` para `.apk`) e `.easignore` para otimizar o empacotamento na nuvem e gerar um instalador independente.

## 📁 Estrutura do Projeto

```text
capitulo-nos/
├── assets/
│   ├── audio/          # Trilha sonora integrada ao bundle
│   ├── fotos/          # Imagens otimizadas e padronizadas pelo script
│   ├── icon.png        # Ícone principal (1024x1024)
│   └── adaptive-icon.png
├── src/
│   ├── components/
│   │   ├── SplashScreen.js
│   │   ├── TimelineCard.js
│   │   └── ClosingLetter.js
│   └── data/
│       └── memorias.js # Módulo gerado automaticamente via script
├── App.js
├── app.json
├── eas.json
└── .easignore
