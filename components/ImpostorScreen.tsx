import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, Dimensions } from 'react-native';

interface ImpostorScreenProps {
  onBack: () => void;
}

interface GameState {
  word: string;
  impostors: number[];
  currentPlayerIndex: number;
  playerHints: { [key: number]: string };
}

const uatWords = [
  { word: 'Becerra', hints: ['Moreno', 'Examenes', 'Bendicion', 'Persona', 'Maestro'] },
  { word: 'Castan', hints: ['Azul', 'Noticias', 'Panza', 'Persona', 'Maestro'] },
  { word: 'Mototo', hints: ['Montar', 'Computo', 'Persona', 'Maestro'] },
  { word: 'Cordi', hints: ['Circulo', 'Amplio', 'Viaje', 'Persona', 'Maestro'] },
  { word: 'Eder', hints: ['Mujer', 'Lentes', 'Barco', 'Sin aura', 'Persona', 'Maestro'] },
  { word: 'Wilfrido', hints: ['Cubrebocas', 'Salvar', 'Maestro', 'Persona'] },
  { word: 'Omar', hints: ['Barco', 'Mochila', 'Pelo', 'Maestro', 'Persona'] },
  { word: 'Ing. Hugol', hints: ['Voz', 'Barba', 'Futbol', 'Porro', 'Persona'] },
  { word: 'CASA (ingeniería)', hints: ['Porro', 'Memo', 'Humo', 'Lugar', 'Pasillo'] },
  { word: 'Ingenieria', hints: ['Porro', 'Ingenio', 'Innovacion', 'Matematicas', 'Lugar'] },
  { word: 'Comercio', hints: ['Retas', 'Tacos', 'Dinero', 'Lugar'] },
  { word: 'FADU', hints: ['Sombra', 'Estructura', 'Variedad', 'Lugar', 'Travesti'] },
  { word: 'Odonto', hints: ['Radiologia', 'Mordida', 'Blanco', 'Lugar'] },
  { word: 'Cerve', hints: ['Musica', 'Television', 'Hielos', 'Noche', 'Lugar'] },
  { word: 'CELAB', hints: ['Comida', 'Mesas', 'Blanco', 'Lugar', 'Hamburguesa'] },
  { word: 'Colera', hints: ['Comida', 'Salida', 'Enfermedad', 'Lugar'] },
  { word: 'El Apa', hints: ['Comida', 'Camioneta', 'Pelon', 'Puesto'] },
  { word: 'Juanpy', hints: ['Futbol', 'Apodos', 'Real Madrid', 'Jaiba Brava', 'Persona', 'Valorant'] },
  { word: 'Adrian', hints: ['Valorant', 'Barcelona', 'Cruz Azul', 'Lentes', 'Apellido', 'Persona', 'Mandilon', 'Volley'] },
  { word: 'David', hints: ['Lol', 'Moreno', 'PSG', 'Cruz Azul', 'Pelon', 'Persona', 'Mandilon', 'Baño'] },
  { word: 'Christian', hints: ['Retas', 'Blanco', 'Valorant', 'Chivas', 'Pequeño', 'Persona', 'Bocha', 'Volley'] },
  { word: 'Narez', hints: ['Carro', 'Pies', 'Pasa', 'Bocha', 'Chivas', 'Jaiba Brava', 'Persona', 'Cagar'] },
  { word: 'Niño', hints: ['Pequeño', 'Chamarra', 'Blanco', 'iPhone', 'Persona'] },
  { word: 'Uli', hints: ['Futbol', 'Barcelona', 'Cruz Azul', 'Abuelo', 'Lentes', 'Pequeño', 'Persona'] },
  { word: 'Falcon', hints: ['Mamado', 'Ausente', 'Repeticion', 'Moreno', 'Lentes', 'Persona', 'Casa'] },
  { word: 'Jaime', hints: ['Ausente', 'Apellido', 'Novia', 'Casa', 'Persona', 'Mandilon', 'Volley'] },
  { word: 'Beltran', hints: ['Grande', 'Barba', 'El uno', 'Lentes', 'Luna', 'Persona'] },
  { word: 'Isaias', hints: ['Rancho', 'Sudor', 'Nariz', 'Liberar', 'Persona'] },
  { word: 'Four Loko', hints: ['Lata', 'Oxxo', 'Playa', 'Locura'] },
  { word: 'TilinFest', hints: ['Exceso', 'Evento', 'Vomito'] },
  { word: 'Nelly', hints: ['Cigarro', 'Yo si', 'Pelo', 'Persona'] },
  { word: 'Chilaquiles', hints: ['Tortilla', 'Tomate', 'Triagulo', 'Comida'] },
  { word: 'Maruchan', hints: ['Barato', 'Todos Lados', 'Comida'] },
  { word: 'Taco Pirata', hints: ['Combo', 'Tortilla', 'Queso', 'Comida'] },
  { word: 'Caudillo', hints: ['Frio', 'Pasillo', 'Vaso', 'Cafe'] },
  { word: 'UATetones FC', hints: ['Aura', 'Ilusion', 'Anual', 'Amarillo', 'Azul', 'Blanco y Negro'] },
  { word: 'Fabian', hints: ['Hongo', 'Chaparro', 'Persona', 'Bochita'] },
  { word: 'Tote Luis', hints: ['Hora', 'Panza', 'Maestro', 'Conexión', 'Camioneta'] },
  { word: 'Ferchis', hints: ['Blanco', 'Tilin', 'Persona', 'Pareja'] },
  { word: 'Crispin', hints: ['Universidad', 'Pendejo', 'Construcción', 'Persona'] },
  { word: 'Dante', hints: ['Soborno', 'Paga', 'Reprobar', 'Maestro', 'Hijo'] },
];

const ImpostorScreen: React.FC<ImpostorScreenProps> = ({ onBack }) => {
  const [screen, setScreen] = useState<'categories' | 'setup' | 'playing' | 'results'>('categories');
  const [impostorCount, setImpostorCount] = useState(1);
  const [playerName, setPlayerName] = useState('');
  const [players, setPlayers] = useState<string[]>([]);
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [showRevealedResults, setShowRevealedResults] = useState(false);
  const [startingPlayer, setStartingPlayer] = useState(0);

  const categories = [
    {
      id: 'uat',
      name: 'UAT',
      description: 'Cosas relacionadas a los UATetones, personas cosas etc.',
    },
  ];

  const handleCategorySelect = () => {
    setScreen('setup');
    setImpostorCount(1);
    setPlayers([]);
    setPlayerName('');
  };

  const handleAddPlayer = () => {
    if (playerName.trim()) {
      setPlayers([...players, playerName.trim()]);
      setPlayerName('');
    }
  };

  const handleRemovePlayer = (index: number) => {
    setPlayers(players.filter((_, i) => i !== index));
  };

  const getRandomWord = () => {
    return uatWords[Math.floor(Math.random() * uatWords.length)];
  };

  const handleStartGame = () => {
    if (players.length < 3) return;

    // Seleccionar palabra al azar
    const randomWord = getRandomWord();

    // Seleccionar impostores al azar
    const impostorIndices: number[] = [];
    const availableIndices = Array.from({ length: players.length }, (_, i) => i);
    for (let i = 0; i < Math.min(impostorCount, players.length); i++) {
      const randomIndex = Math.floor(Math.random() * availableIndices.length);
      impostorIndices.push(availableIndices[randomIndex]);
      availableIndices.splice(randomIndex, 1);
    }

    // Seleccionar pistas diferentes para cada impostor
    const playerHints: { [key: number]: string } = {};
    const usedHintIndices = new Set<number>();

    impostorIndices.forEach((impostorIdx) => {
      let hintIndex: number;
      do {
        hintIndex = Math.floor(Math.random() * randomWord.hints.length);
      } while (usedHintIndices.has(hintIndex) && usedHintIndices.size < randomWord.hints.length);
      
      usedHintIndices.add(hintIndex);
      playerHints[impostorIdx] = randomWord.hints[hintIndex];
    });

    const newGameState: GameState = {
      word: randomWord.word,
      impostors: impostorIndices,
      currentPlayerIndex: 0,
      playerHints,
    };

    setGameState(newGameState);
    setScreen('playing');
  };

  const handleNextPlayer = () => {
    if (!gameState) return;
    if (gameState.currentPlayerIndex < players.length - 1) {
      setGameState({
        ...gameState,
        currentPlayerIndex: gameState.currentPlayerIndex + 1,
      });
    } else {
      // Todos ven sus roles, ir a resultados
      const randomStart = Math.floor(Math.random() * players.length);
      setStartingPlayer(randomStart);
      setScreen('results');
    }
  };

  const handlePreviousPlayer = () => {
    if (!gameState) return;
    if (gameState.currentPlayerIndex > 0) {
      setGameState({
        ...gameState,
        currentPlayerIndex: gameState.currentPlayerIndex - 1,
      });
    }
  };

  const handleBackToSetup = () => {
    setScreen('setup');
    setGameState(null);
  };

  const handleAddNewPlayer = () => {
    setScreen('setup');
  };

  const handlePlayAgain = () => {
    setScreen('setup');
    setGameState(null);
    setShowRevealedResults(false);
  };



  const handleGoHome = () => {
    setScreen('setup');
    setGameState(null);
    setShowRevealedResults(false);
    setPlayers([]);
    onBack();
  };

  const handleRevealResults = () => {
    setShowRevealedResults(!showRevealedResults);
  };

  // Pantalla de Categorías
  if (screen === 'categories') {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack}>
            <Text style={styles.backButton}>← Atrás</Text>
          </TouchableOpacity>
          <Text style={styles.title}>🎭 Modo Impostor</Text>
        </View>

        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
          <Text style={styles.sectionTitle}>Selecciona una categoría:</Text>
          
          {categories.map((category) => (
            <TouchableOpacity 
              key={category.id} 
              style={styles.categoryCard}
              onPress={handleCategorySelect}
            >
              <Text style={styles.categoryName}>{category.name}</Text>
              <Text style={styles.categoryDescription}>{category.description}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    );
  }

  // Pantalla de Setup
  if (screen === 'setup' && !gameState) {
    const canStartGame = players.length >= 3;

    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setScreen('categories')}>
            <Text style={styles.backButton}>← Atrás</Text>
          </TouchableOpacity>
          <Text style={styles.title}>⚙️ Configuración del Juego</Text>
        </View>

        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
          {/* Seleccionar Impostores */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Número de Impostores:</Text>
            <View style={styles.impostorSelector}>
              <TouchableOpacity 
                style={[styles.impostorButton, impostorCount === 1 && styles.impostorButtonActive]}
                onPress={() => setImpostorCount(1)}
              >
                <Text style={[styles.impostorButtonText, impostorCount === 1 && styles.impostorButtonTextActive]}>
                  1 Impostor
                </Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.impostorButton, impostorCount === 2 && styles.impostorButtonActive]}
                onPress={() => setImpostorCount(2)}
              >
                <Text style={[styles.impostorButtonText, impostorCount === 2 && styles.impostorButtonTextActive]}>
                  2 Impostores
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Agregar Jugadores */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Agregar Jugadores:</Text>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Nombre del jugador..."
                placeholderTextColor="#777"
                value={playerName}
                onChangeText={setPlayerName}
                onSubmitEditing={handleAddPlayer}
              />
              <TouchableOpacity style={styles.addButton} onPress={handleAddPlayer}>
                <Text style={styles.addButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Lista de Jugadores */}
          {players.length > 0 && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Jugadores ({players.length}):</Text>
              {players.map((player, index) => (
                <View key={index} style={styles.playerCard}>
                  <Text style={styles.playerName}>{player}</Text>
                  <TouchableOpacity onPress={() => handleRemovePlayer(index)}>
                    <Text style={styles.removeButton}>✕</Text>
                  </TouchableOpacity>
                </View>
              ))}
            </View>
          )}

          {players.length < 3 && players.length > 0 && (
            <View style={styles.warningBox}>
              <Text style={styles.warningText}>
                Necesitas al menos 3 jugadores para empezar ({players.length}/3)
              </Text>
            </View>
          )}
        </ScrollView>

        {/* Botón Flotante Empezar Juego */}
        {players.length >= 3 && (
          <TouchableOpacity 
            style={styles.floatingButton}
            onPress={handleStartGame}
          >
            <Text style={styles.floatingButtonText}>🎮 Empezar Juego</Text>
          </TouchableOpacity>
        )}
      </View>
    );
  }

  // Pantalla de Resultados
  if (screen === 'results' && gameState) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setScreen('setup')}>
            <Text style={styles.backButton}>← Atrás</Text>
          </TouchableOpacity>
          <Text style={styles.title}>📊 Fin de la Ronda</Text>
        </View>

        <ScrollView style={styles.content} contentContainerStyle={styles.resultsContentContainer}>
          {/* Quién empieza */}
          <View style={styles.section}>
            <Text style={styles.resultTitle}>🎬 Comienza la Ronda:</Text>
            <View style={styles.startingPlayerBox}>
              <Text style={styles.startingPlayerName}>{players[startingPlayer]}</Text>
              <Text style={styles.startingPlayerSubtitle}>inicia la ronda</Text>
            </View>
          </View>

          {/* Botón Revelar Resultados */}
          {!showRevealedResults && (
            <TouchableOpacity 
              style={styles.revealButton}
              onPress={handleRevealResults}
            >
              <Text style={styles.revealButtonText}>👁️ Revelar Resultados</Text>
            </TouchableOpacity>
          )}

          {/* Resultados Revelados */}
          {showRevealedResults && (
            <View>
              {/* Palabra */}
              <View style={styles.resultBox}>
                <Text style={styles.resultLabel}>La Palabra Era:</Text>
                <Text style={styles.resultWord}>{gameState.word}</Text>
              </View>

              {/* Impostores */}
              <View style={styles.impostoresBox}>
                <Text style={styles.resultLabel}>🕵️ Impostores:</Text>
                {gameState.impostors.map((impostorIdx) => (
                  <View key={impostorIdx} style={styles.impostorResultCard}>
                    <Text style={styles.impostorResultName}>{players[impostorIdx]}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          <View style={styles.buttonGroupContainerInline}>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={handleAddNewPlayer}
            >
              <Text style={styles.actionButtonText}>➕ Agregar Jugador</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.buttonGroupContainerInline}>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={handlePlayAgain}
            >
              <Text style={styles.actionButtonText}>🔄 Volver a Jugar</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.buttonGroupContainerInline}>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={handleGoHome}
            >
              <Text style={styles.actionButtonText}>🏠 Ir a Principal</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    );
  }

  // Pantalla de Juego
  if (screen === 'playing' && gameState) {
    const currentPlayerIdx = gameState.currentPlayerIndex;
    const currentPlayer = players[currentPlayerIdx];
    const isImpostor = gameState.impostors.includes(currentPlayerIdx);
    const otherImpostorIdx = gameState.impostors.find(idx => idx !== currentPlayerIdx);

    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBackToSetup}>
            <Text style={styles.backButton}>← Atrás</Text>
          </TouchableOpacity>
          <Text style={styles.title}>🎮 Revelación de Rol</Text>
        </View>

        <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
          <View style={styles.playerIndicator}>
            <Text style={styles.playerNumber}>Jugador {currentPlayerIdx + 1} de {players.length}</Text>
            <Text style={styles.playerNameLarge}>{currentPlayer}</Text>
          </View>

          <View style={[styles.roleBox, isImpostor ? styles.roleBoxImpostor : styles.roleBoxInnocent]}>
            <Text style={styles.roleTitle}>
              {isImpostor ? '🕵️ ERES IMPOSTOR' : '😇 ERES INOCENTE'}
            </Text>

            {isImpostor ? (
              <View>
                <Text style={styles.hintLabel}>Tu Pista:</Text>
                <Text style={styles.hintText}>{gameState.playerHints[currentPlayerIdx]}</Text>

                {gameState.impostors.length === 2 && otherImpostorIdx !== undefined && (
                  <View style={styles.partnerBox}>
                    <Text style={styles.partnerLabel}>Tu Compañero Impostor:</Text>
                    <Text style={styles.partnerName}>{players[otherImpostorIdx]}</Text>
                    <Text style={styles.partnerHintLabel}>Pista de tu compañero:</Text>
                    <Text style={styles.partnerHint}>{gameState.playerHints[otherImpostorIdx]}</Text>
                  </View>
                )}
              </View>
            ) : (
              <View>
                <Text style={styles.wordLabel}>La Palabra es:</Text>
                <Text style={styles.wordText}>{gameState.word}</Text>
              </View>
            )}
          </View>

          {/* Navegación */}
          <View style={styles.navigationContainer}>
            <TouchableOpacity 
              style={[styles.navButton, currentPlayerIdx === 0 && styles.navButtonDisabled]}
              onPress={handlePreviousPlayer}
              disabled={currentPlayerIdx === 0}
            >
              <Text style={styles.navButtonText}>← Anterior</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.navButton]}
              onPress={handleNextPlayer}
            >
              <Text style={styles.navButtonText}>{currentPlayerIdx === players.length - 1 ? '✓ Terminar' : 'Siguiente →'}</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>
    );
  }

  return <View />;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1419',
  },
  header: {
    backgroundColor: '#0f1419',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#2a3f5f',
  },
  backButton: {
    fontSize: 16,
    color: '#4db8ff',
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#4db8ff',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  contentContainer: {
    paddingBottom: 120,
  },
  resultsContentContainer: {
    paddingBottom: 30,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4db8ff',
    marginBottom: 15,
  },
  categoryCard: {
    backgroundColor: '#1a2332',
    borderRadius: 12,
    padding: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#2a3f5f',
  },
  categoryName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4db8ff',
    marginBottom: 8,
  },
  categoryDescription: {
    fontSize: 14,
    color: '#8892a6',
    fontStyle: 'italic',
  },
  impostorSelector: {
    flexDirection: 'row',
    gap: 10,
  },
  impostorButton: {
    flex: 1,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#2a3f5f',
    backgroundColor: '#1a2332',
    alignItems: 'center',
  },
  impostorButtonActive: {
    borderColor: '#2ecc71',
    backgroundColor: 'rgba(46, 204, 113, 0.1)',
  },
  impostorButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#8892a6',
  },
  impostorButtonTextActive: {
    color: '#2ecc71',
  },
  inputContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  input: {
    flex: 1,
    backgroundColor: '#1a2332',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    color: '#fff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#2a3f5f',
  },
  addButton: {
    backgroundColor: '#2ecc71',
    borderRadius: 10,
    paddingHorizontal: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  playerCard: {
    backgroundColor: '#1a2332',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2a3f5f',
  },
  playerName: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
  removeButton: {
    fontSize: 20,
    color: '#8b4513',
    fontWeight: 'bold',
  },
  warningBox: {
    backgroundColor: 'rgba(139, 69, 19, 0.2)',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginTop: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#8b4513',
  },
  warningText: {
    fontSize: 16,
    color: '#8b4513',
    fontWeight: '500',
  },
  playerIndicator: {
    backgroundColor: '#1a2332',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2a3f5f',
  },
  playerNumber: {
    fontSize: 14,
    color: '#8892a6',
    marginBottom: 10,
  },
  playerNameLarge: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#4db8ff',
  },
  roleBox: {
    borderRadius: 15,
    padding: 25,
    marginBottom: 20,
    alignItems: 'center',
  },
  roleBoxInnocent: {
    backgroundColor: 'rgba(46, 204, 113, 0.1)',
    borderWidth: 2,
    borderColor: '#2ecc71',
  },
  roleBoxImpostor: {
    backgroundColor: 'rgba(139, 69, 19, 0.1)',
    borderWidth: 2,
    borderColor: '#8b4513',
  },
  roleTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 20,
  },
  hintLabel: {
    fontSize: 16,
    color: '#8892a6',
    marginBottom: 10,
  },
  hintText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4db8ff',
    textAlign: 'center',
    marginBottom: 20,
  },
  wordLabel: {
    fontSize: 16,
    color: '#8892a6',
    marginBottom: 10,
  },
  wordText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#2ecc71',
    textAlign: 'center',
  },
  partnerBox: {
    backgroundColor: '#1a2332',
    borderRadius: 10,
    padding: 15,
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#2a3f5f',
  },
  partnerLabel: {
    fontSize: 14,
    color: '#4db8ff',
    marginBottom: 8,
    fontWeight: '600',
  },
  partnerName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
    textAlign: 'center',
  },
  partnerHintLabel: {
    fontSize: 14,
    color: '#4db8ff',
    marginBottom: 8,
    fontWeight: '600',
  },
  partnerHint: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4db8ff',
    textAlign: 'center',
  },
  navigationContainer: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 30,
  },
  navButton: {
    flex: 1,
    backgroundColor: '#4db8ff',
    borderRadius: 10,
    paddingVertical: 15,
    alignItems: 'center',
  },
  navButtonDisabled: {
    opacity: 0.4,
  },
  navButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  floatingButton: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#2ecc71',
    borderRadius: 15,
    paddingVertical: 18,
    paddingHorizontal: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  floatingButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4db8ff',
    marginBottom: 20,
    textAlign: 'center',
  },
  startingPlayerBox: {
    backgroundColor: '#1a2332',
    borderRadius: 15,
    padding: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2a3f5f',
  },
  startingPlayerName: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#4db8ff',
    marginBottom: 10,
  },
  startingPlayerSubtitle: {
    fontSize: 16,
    color: '#8892a6',
  },
  revealButton: {
    backgroundColor: '#4db8ff',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginVertical: 20,
  },
  revealButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  resultBox: {
    backgroundColor: 'rgba(46, 204, 113, 0.1)',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#2ecc71',
    alignItems: 'center',
  },
  resultLabel: {
    fontSize: 16,
    color: '#8892a6',
    marginBottom: 15,
  },
  resultWord: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#2ecc71',
  },
  impostoresBox: {
    marginBottom: 20,
  },
  impostorResultCard: {
    backgroundColor: 'rgba(139, 69, 19, 0.1)',
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#8b4513',
  },
  impostorResultName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#8b4513',
    marginBottom: 5,
  },
  impostorResultHint: {
    fontSize: 14,
    color: '#4db8ff',
  },
  buttonGroupContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    flexDirection: 'column',
    gap: 10,
  },
  buttonGroupContainerInline: {
    flexDirection: 'column',
    gap: 10,
    marginTop: 20,
  },
  actionButton: {
    backgroundColor: '#4db8ff',
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  actionButtonSecondary: {
    backgroundColor: '#2ecc71',
  },
  actionButtonText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
});

export default ImpostorScreen;
