import { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TextInput,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import VehicleCard from '../components/VehicleCard';
import { vehiclesData } from '../data/vehicles';
import { Vehicle } from '../types';

const HomeScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const vehicles = useMemo(
    () =>
      searchQuery === ''
        ? vehiclesData
        : vehiclesData.filter(
            (vehicle) =>
              vehicle.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              vehicle.type.toLowerCase().includes(searchQuery.toLowerCase())
          ),
    [searchQuery]
  );

  const handleBookPress = (vehicle: Vehicle) => {
    Alert.alert(
      'Book Vehicle',
      `You selected ${vehicle.name} at $${vehicle.price}/day. This feature will be available in a future update.`,
      [{ text: 'OK' }]
    );
  };

  const renderVehicle = ({ item }: { item: Vehicle }) => (
    <VehicleCard vehicle={item} onPress={() => handleBookPress(item)} />
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <MaterialCommunityIcons name="car-off" size={64} color="#ccc" />
      <Text style={styles.emptyTitle}>No vehicles found</Text>
      <Text style={styles.emptySubtext}>
        Try adjusting your search to find what you're looking for
      </Text>
    </View>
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
          onChangeText={setSearchQuery}
        />
        {searchQuery !== '' && (
          <Text style={styles.resultCount}>{vehicles.length} results</Text>
        )}
      </View>

      <FlatList
        data={vehicles}
        renderItem={renderVehicle}
        keyExtractor={(item: Vehicle) => item.id}
        contentContainerStyle={[
          styles.listContent,
          vehicles.length === 0 && styles.listContentEmpty,
        ]}
        ListEmptyComponent={renderEmptyState}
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
  listContentEmpty: {
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#999',
    marginTop: 12,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#bbb',
    marginTop: 6,
    textAlign: 'center',
  },
});

export default HomeScreen;
