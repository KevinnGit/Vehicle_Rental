import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Vehicle } from '../types';

interface VehicleCardProps {
  vehicle: Vehicle;
  onPress: () => void;
}

const VehicleCard = ({ vehicle, onPress }: VehicleCardProps) => {
  return (
    <View style={styles.card}>
      <Image source={{ uri: vehicle.image }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.name}>{vehicle.name}</Text>
        <Text style={styles.type}>{vehicle.type}</Text>

        <View style={styles.details}>
          <View style={styles.detailItem}>
            <MaterialCommunityIcons name="account" size={16} color="#666" />
            <Text style={styles.detailText}>{vehicle.seats} seats</Text>
          </View>
          <View style={styles.detailItem}>
            <MaterialCommunityIcons name="speedometer" size={16} color="#666" />
            <Text style={styles.detailText}>{vehicle.transmission}</Text>
          </View>
          <View style={styles.detailItem}>
            <MaterialCommunityIcons name="gas-station" size={16} color="#666" />
            <Text style={styles.detailText}>{vehicle.fuelType}</Text>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.price}>${vehicle.price}/day</Text>
          <TouchableOpacity style={styles.button} onPress={onPress}>
            <Text style={styles.buttonText}>Book Now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: {
    width: '100%',
    height: 200,
    backgroundColor: '#f0f0f0',
  },
  content: {
    padding: 16,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  type: {
    fontSize: 14,
    color: '#999',
    marginBottom: 12,
  },
  details: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 20,
  },
  detailText: {
    fontSize: 12,
    color: '#666',
    marginLeft: 6,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});

export default VehicleCard;
