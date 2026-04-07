import React, { useState, useEffect } from 'react';
import { Text, View, Image, Button, SafeAreaView } from 'react-native';

export default function App() {
  const [dogImage, setDogImage] = useState(null);

  const fetchDog = () => {
    fetch('https://dog.ceo/api/breeds/image/random')
      .then(res => res.json())
      .then(json => setDogImage(json.message));
  };

  useEffect(() => {
    fetchDog();
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      
      <Text style={{ fontSize: 24, marginBottom: 20 }}>Gerador de Cachorro</Text>

      {dogImage && (
        <Image 
          source={{ uri: dogImage }} 
          style={{ width: 300, height: 300, marginBottom: 20 }} 
        />
      )}

      <Button 
        title="Novo Cachorro" 
        onPress={fetchDog} 
      />

    </SafeAreaView>
  );
}