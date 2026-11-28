import {
  View, Text, TouchableOpacity, ImageBackground, ImageSourcePropType, StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

type Props = {
  title: string;
  description: string;
  tag: string;
  image: ImageSourcePropType;
  accent: string; 
  onPress: () => void;
};

export default function GameCard({ title, description, tag, image, accent, onPress }: Props) {
  return (
    <TouchableOpacity
      activeOpacity={0.92}
      onPress={onPress}
      style={[styles.wrapper, { shadowColor: accent }]}
    >
      <ImageBackground source={image} style={styles.image} resizeMode="cover">
        <LinearGradient
          colors={['rgba(11,11,30,0.05)', 'rgba(11,11,30,0.55)', 'rgba(11,11,30,0.95)']}
          locations={[0, 0.5, 1]}
          style={styles.overlay}
        >
          <View style={[styles.tag, { backgroundColor: accent }]}>
            <Text style={styles.tagText}>{tag}</Text>
          </View>

          <View style={styles.bottomRow}>
            <View style={styles.textBox}>
              <Text style={styles.title}>{title}</Text>
              <Text style={styles.description}>{description}</Text>
            </View>

            <View style={[styles.playButton, { backgroundColor: accent }]}>
              <Ionicons name="play" size={22} color="#fff" />
            </View>
          </View>
        </LinearGradient>
      </ImageBackground>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    borderRadius: 24,
    marginBottom: 18,
    shadowOpacity: 0.45,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 10,
  },
  image: {
    height: 190,
    borderRadius: 24,
    overflow: 'hidden', 
  },
  overlay: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 16,
  },
  tag: {
    alignSelf: 'flex-start',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tagText: { color: '#fff', fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  bottomRow: { flexDirection: 'row', alignItems: 'flex-end' },
  textBox: { flex: 1, marginRight: 12 },
  title: { color: '#fff', fontSize: 22, fontWeight: '900' },
  description: { color: 'rgba(255,255,255,0.8)', fontSize: 13, marginTop: 3 },
  playButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
});