import { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  SafeAreaView,
  TextInput,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import VehicleCard from '../components/VehicleCard';
import { vehiclesData } from '../data/vehicles';
import { Vehicle } from '../types';

/**
 * HomeScreen Component
 * 
 * Displays a list of available vehicles with search functionality.
 * 
 * Key Learning Concepts:
 * - useState: Manage search query and filtered vehicles list
 * - FlatList: Efficiently render large lists
 * - TextInput: Capture user search input
 * - Conditional rendering: Show search results based on query
 */
const HomeScreen = ({ navigation }: { navigation: any }) => {
  // State for search input
  const [searchQuery, setSearchQuery] = useState('');
  // State for filtered vehicles list
  const [vehicles, setVehicles] = useState<Vehicle[]>(vehiclesData);

  const handleSearch = (text: string) => {
    setSearchQuery(text);
    if (text === '') {
      setVehicles(vehiclesData);
    } else {
      const filtered = vehiclesData.filter(
        (vehicle) =>
          vehicle.name.toLowerCase().includes(text.toLowerCase()) ||
          vehicle.type.toLowerCase().includes(text.toLowerCase())
      );
      setVehicles(filtered);
    }
  };

  const handleBookPress = (vehicle: Vehicle) => {
    navigation.navigate('VehicleDetail', { vehicle });
  };

  const renderVehicle = ({ item }: { item: Vehicle }) => (
    <VehicleCard vehicle={item} onPress={() => handleBookPress(item)} />
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Vehicle Rental</Text>
        <Text style={styles.headerSubtitle}>Find your perfect ride</Text>
      </View>

      <View style={styles.searchContainer}>
        <MaterialCommunityIcons name="magnify" size={20} color="#999" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search vehicles..."
          value={searchQuery}
          onChangeText={handleSearch}
        />
        {searchQuery !== '' && (
          <Text style={styles.resultCount}>{vehicles.length} results</Text>
        )}
      </View>

      <FlatList
        data={vehicles}
        renderItem={renderVehicle}
        keyExtractor={(item: Vehicle) => item.id}
        contentContainerStyle={styles.listContent}
        scrollEnabled={true}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#999',
    marginTop: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  searchInput: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    fontSize: 14,
  },
  resultCount: {
    fontSize: 12,
    color: '#999',
    marginLeft: 8,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
});

export default HomeScreen;
