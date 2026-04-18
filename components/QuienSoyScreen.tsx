import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Dimensions, Image } from 'react-native';

interface QuienSoyScreenProps {
  onBack: () => void;
}

interface Character {
  name: string;
  photo?: any;
  imageUrl?: string;
}

interface Category {
  id: string;
  name: string;
  emoji: string;
  description: string;
  characters: Character[];
}

const characterPhotos: { [key: string]: any } = {
  Adrian: require('../assets/Adrian.jpeg'),
  David: require('../assets/David.jpeg'),
  Juanpy: require('../assets/Juanpy.jpeg'),
  Erick: require('../assets/Erick.jpeg'),
  Christian: require('../assets/Christian.jpeg'),
};

const characters: Character[] = [
  { name: 'Adrian', photo: characterPhotos.Adrian },
  { name: 'David', photo: characterPhotos.David },
  { name: 'Juanpy', photo: characterPhotos.Juanpy },
  { name: 'Erick', photo: characterPhotos.Erick },
  { name: 'Christian', photo: characterPhotos.Christian },
  { name: 'Niño' },
  { name: 'Brandon' },
  { name: 'Charly' },
  { name: 'Falcon' },
  { name: 'Jaime' },
  { name: 'Jerry' },
  { name: 'Peter' },
  { name: 'Uli' },
  { name: 'Beltran' },
  { name: 'Ferchis' },
  { name: 'Crispin' },
  { name: 'Mafer' },
  { name: 'Ale' },
  { name: 'Lelis' },
  
];

const futbolCharacters: Character[] = [
  { name: 'Messi', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Lionel_Messi_20180626.jpg/220px-Lionel_Messi_20180626.jpg' },
  { name: 'Neymar', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Neymar_2016.jpg/220px-Neymar_2016.jpg' },
  { name: 'Luis Suarez', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Luis_Su%C3%A1rez_2018.jpg/220px-Luis_Su%C3%A1rez_2018.jpg' },
  { name: 'Vinicius', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Vinicius_Junior_2023.jpg/220px-Vinicius_Junior_2023.jpg' },
  { name: 'Ronaldinho', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Ronaldinho_Asy_2013.jpg/220px-Ronaldinho_Asy_2013.jpg' },
  { name: 'Cristiano Ronaldo', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Cristiano_Ronaldo_playing_for_Al_Nassr_FC_vs_Cristiano_Ronaldo_playing_for_Al_Nassr_FC.png/220px-Cristiano_Ronaldo_playing_for_Al_Nassr_FC_vs_Cristiano_Ronaldo_playing_for_Al_Nassr_FC.png' },
  { name: 'Courtois', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Thibaut_Courtois_2023.jpg/220px-Thibaut_Courtois_2023.jpg' },
  { name: 'Santiago Gimenez', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Santiago_Gimenez_2022.jpg/220px-Santiago_Gimenez_2022.jpg' },
  { name: 'Malagon', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Luis_Malag%C3%B3n_2023.jpg/220px-Luis_Malag%C3%B3n_2023.jpg' },
  { name: 'Donnarumma', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Gianluigi_Donnarumma_2023.jpg/220px-Gianluigi_Donnarumma_2023.jpg' },
  { name: 'Lamine Yamal', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Lamine_Yamal_Euro_2024.jpg/220px-Lamine_Yamal_Euro_2024.jpg' },
  { name: 'Pedri', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/89/Pedri_2024.jpg/220px-Pedri_2024.jpg' },
  { name: 'Vitinha', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/Vitinha_2023.jpg/220px-Vitinha_2023.jpg' },
  { name: 'Dembele', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ae/Ousmane_Demb%C3%A9l%C3%A9_2018.jpg/220px-Ousmane_Demb%C3%A9l%C3%A9_2018.jpg' },
  { name: 'Griezmann', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Antoine_Griezmann_2016.jpg/220px-Antoine_Griezmann_2016.jpg' },
  { name: 'Benzema', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9b/Karim_Benzema_2018.jpg/220px-Karim_Benzema_2018.jpg' },
  { name: 'Modric', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Luka_Modric_2023.jpg/220px-Luka_Modric_2023.jpg' },
  { name: 'Ronald Araujo', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Ronald_Araj%C3%BA_2023.jpg/220px-Ronald_Araj%C3%BA_2023.jpg' },
  { name: 'Cubarsi', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Pau_Cubarsi_2023.jpg/220px-Pau_Cubarsi_2023.jpg' },
  { name: 'Valverde', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Federico_Valverde_2023.jpg/220px-Federico_Valverde_2023.jpg' },
  { name: 'Ter Stegen', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Marc-Andr%C3%A9_ter_Stegen_2023.jpg/220px-Marc-Andr%C3%A9_ter_Stegen_2023.jpg' },
  { name: 'Mbappe', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Kylian_Mbapp%C3%A9_2023.jpg/220px-Kylian_Mbapp%C3%A9_2023.jpg' },
  { name: 'Harry Kane', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Harry_Kane_2018.jpg/220px-Harry_Kane_2018.jpg' },
  { name: 'Ronaldo Nazario', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Ronaldo_Nazario_2018.jpg/220px-Ronaldo_Nazario_2018.jpg' },
  { name: 'Rodrygo Goes', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Rodrygo_Goes_2023.jpg/220px-Rodrygo_Goes_2023.jpg' },
  { name: 'Chicharito', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Javier_Hernandez_2018.jpg/220px-Javier_Hernandez_2018.jpg' },
  { name: 'Florian Wirtz', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Florian_Wirtz_2023.jpg/220px-Florian_Wirtz_2023.jpg' },
  { name: 'Frenkie de Jong', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Frenkie_de_Jong_2023.jpg/220px-Frenkie_de_Jong_2023.jpg' },
  { name: 'Robert Lewandowski', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Robert_Lewandowski_2023.jpg/220px-Robert_Lewandowski_2023.jpg' },
  { name: 'Julian Alvarez', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Juli%C3%A1n_%C3%81lvarez_2023.jpg/220px-Juli%C3%A1n_%C3%81lvarez_2023.jpg' },
  { name: 'Raphinha', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Raphinha_2023.jpg/220px-Raphinha_2023.jpg' },
  { name: 'Haaland', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Erling_Haaland_2023.jpg/220px-Erling_Haaland_2023.jpg' },
  { name: 'Rodri', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b5/Rodri_2023.jpg/220px-Rodri_2023.jpg' },
  { name: 'Barcelona', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/FC_Barcelona_%282009%29.svg/220px-FC_Barcelona_%282009%29.svg.png' },
  { name: 'Real Madrid', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Real_Madrid_CF.svg/220px-Real_Madrid_CF.svg.png' },
  { name: 'Atletico de Madrid', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Atletico_Madrid.svg/220px-Atletico_Madrid.svg.png' },
  { name: 'Man City', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Manchester_City_FC_2024.svg/220px-Manchester_City_FC_2024.svg.png' },
  { name: 'Man United', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Manchester_United_FC_badge.svg/220px-Manchester_United_FC_badge.svg.png' },
  { name: 'Chelsea', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Chelsea_FC.svg/220px-Chelsea_FC.svg.png' },
  { name: 'Arsenal', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Arsenal_FC.svg/220px-Arsenal_FC.svg.png' },
  { name: 'Tottenham', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Tottenham_Hotspur.svg/220px-Tottenham_Hotspur.svg.png' },
  { name: 'Liverpool', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Liverpool_FC.svg/220px-Liverpool_FC.svg.png' },
  { name: 'Bayern Munich', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282017%29.svg/220px-FC_Bayern_M%C3%BCnchen_logo_%282017%29.svg.png' },
  { name: 'Borrusia Dortmund', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Borussia_Dortmund_logo.svg/220px-Borussia_Dortmund_logo.svg.png' },
  { name: 'Inter Milan', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/FC_Internazionale_2021.svg/220px-FC_Internazionale_2021.svg.png' },
  { name: 'AC Milan', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/AC_Milan.svg/220px-AC_Milan.svg.png' },
  { name: 'Juventus', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Juventus_FC_2017_vertical_logo.svg/220px-Juventus_FC_2017_vertical_logo.svg.png' },
  { name: 'PSG', imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a7/Paris_Saint-Germain_2022.svg/220px-Paris_Saint-Germain_2022.svg.png' },
  { name: 'Mundial' },
  { name: 'Champions' },
  { name: 'La Liga (España)' },
  { name: 'Premier League (Inglaterra)' },
  { name: 'Serie A (Italia)' },
  { name: 'Bundesliga (Alemania)' },
  { name: 'Ligue One (Francia)' },
];

const categories: Category[] = [
  {
    id: 'uatetones',
    name: 'UATetones',
    emoji: '👥',
    description: 'Identifica a los miembros del grupo',
    characters: characters,
  },
  {
    id: 'futbol',
    name: 'Fútbol',
    emoji: '⚽',
    description: 'Jugadores y equipos de fútbol',
    characters: futbolCharacters,
  },
];

export default function QuienSoyScreen({ onBack }: QuienSoyScreenProps) {
  const [screen, setScreen] = useState<'categories' | 'playing'>('categories');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [shuffledCharacters, setShuffledCharacters] = useState<Character[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  const handleSelectCategory = (category: Category) => {
    setSelectedCategory(category);
    // Mezclar los personajes al azar
    const shuffled = [...category.characters].sort(() => Math.random() - 0.5);
    setShuffledCharacters(shuffled);
    setCurrentIndex(0);
    setScreen('playing');
  };

  const handleNext = () => {
    if (currentIndex < shuffledCharacters.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Volver a las categorías
      setScreen('categories');
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleBackToCategories = () => {
    setScreen('categories');
  };

  const handleGoHome = () => {
    setScreen('categories');
    onBack();
  };

  // Pantalla de Categorías
  if (screen === 'categories') {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity onPress={onBack}>
            <Text style={styles.backButton}>← Atrás</Text>
          </TouchableOpacity>
          <Text style={styles.title}>🔍 ¿Quién Soy?</Text>
        </View>

        <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
          {categories.map((category) => (
            <View key={category.id} style={styles.categoryCard}>
              <Text style={styles.categoryEmoji}>{category.emoji}</Text>
              <Text style={styles.categoryName}>{category.name}</Text>
              <Text style={styles.categoryDescription}>{category.description}</Text>
              <TouchableOpacity 
                style={styles.startButton}
                onPress={() => handleSelectCategory(category)}
              >
                <Text style={styles.startButtonText}>Empezar a Jugar</Text>
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      </View>
    );
  }

  // Pantalla de Juego
  if (screen === 'playing' && shuffledCharacters.length > 0) {
    const currentCharacter = shuffledCharacters[currentIndex];
    const progress = `${currentIndex + 1} / ${shuffledCharacters.length}`;

    return (
      <View style={styles.container}>
        <View style={styles.playingHeader}>
          <TouchableOpacity onPress={handleBackToCategories}>
            <Text style={styles.backButton}>← Atrás</Text>
          </TouchableOpacity>
          <Text style={styles.playingTitle}>🔍 ¿Quién Soy?</Text>
          <Text style={styles.progress}>{progress}</Text>
        </View>

        <ScrollView 
          contentContainerStyle={styles.playingContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.characterCard}>
            {/* Foto del personaje */}
            {currentCharacter.photo ? (
              <Image
                source={currentCharacter.photo}
                style={styles.characterPhoto}
              />
            ) : currentCharacter.imageUrl ? (
              <Image
                source={{ uri: currentCharacter.imageUrl }}
                style={styles.characterPhoto}
              />
            ) : (
              <View style={styles.photoPlaceholder}>
                <Text style={styles.photoPlaceholderText}>📸</Text>
              </View>
            )}

            {/* Nombre del personaje */}
            <Text style={styles.characterName}>{currentCharacter.name}</Text>
          </View>
        </ScrollView>

        {/* Botones de navegación */}
        <View style={styles.navigationButtons}>
          <TouchableOpacity 
            style={[styles.navButton, currentIndex === 0 && styles.navButtonDisabled]}
            onPress={handlePrevious}
            disabled={currentIndex === 0}
          >
            <Text style={styles.navButtonText}>← Anterior</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.nextButton}
            onPress={handleNext}
          >
            <Text style={styles.nextButtonText}>
              {currentIndex === shuffledCharacters.length - 1 ? 'Terminar' : 'Siguiente →'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text>Cargando...</Text>
    </View>
  );
}

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1419',
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: '#0f1419',
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#2a3f5f',
  },
  playingHeader: {
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: '#0f1419',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#2a3f5f',
  },
  backButton: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4db8ff',
  },
  playingTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4db8ff',
    flex: 1,
    marginLeft: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4db8ff',
    flex: 1,
    marginLeft: 15,
  },
  progress: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0f1419',
    backgroundColor: '#2ecc71',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  playingContent: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryCard: {
    backgroundColor: '#1a2332',
    borderRadius: 16,
    padding: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2a3f5f',
    marginVertical: 20,
  },
  categoryEmoji: {
    fontSize: 60,
    marginBottom: 20,
  },
  categoryName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#4db8ff',
    marginBottom: 10,
    textAlign: 'center',
  },
  categoryDescription: {
    fontSize: 14,
    color: '#8892a6',
    textAlign: 'center',
    marginBottom: 25,
  },
  startButton: {
    backgroundColor: '#2ecc71',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
  },
  startButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
  characterCard: {
    backgroundColor: '#1a2332',
    borderRadius: 16,
    padding: 30,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#2a3f5f',
    width: width - 40,
  },
  photoPlaceholder: {
    width: 250,
    height: 350,
    backgroundColor: '#1a2332',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#2a3f5f',
  },
  photoPlaceholderText: {
    fontSize: 80,
    opacity: 0.5,
  },
  characterPhoto: {
    width: 250,
    height: 350,
    borderRadius: 12,
    marginBottom: 30,
    backgroundColor: '#1a2332',
  },
  characterName: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#4db8ff',
    textAlign: 'center',
    marginTop: 20,
  },
  navigationButtons: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingBottom: 30,
    gap: 15,
  },
  navButton: {
    flex: 1,
    backgroundColor: '#4db8ff',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  navButtonDisabled: {
    opacity: 0.4,
  },
  navButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
  nextButton: {
    flex: 1,
    backgroundColor: '#2ecc71',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
});
