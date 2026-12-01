import React, { useRef, useState } from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View, useWindowDimensions } from 'react-native';
import { useDispatch } from 'react-redux';
import ScrollToTopButton from '../components/ScrollToTopButton';
import { MovieItem, ShowtimeItem, setBookingShowtime } from '../store/bookingSlice';

export default function MovieDetailScreen({ route, navigation }: any) {
  const { movie }: { movie: MovieItem } = route.params;
  const dispatch = useDispatch();
  const { width } = useWindowDimensions();
  const isTabletOrLandscape = width >= 768;

 const scrollViewRef = useRef<any>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const handleSelectShowtime = (st: ShowtimeItem) => {
    dispatch(setBookingShowtime(st));
    navigation.navigate('SeatSelection');
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#090D16', paddingTop: 36 }}>
      <View style={{ flexDirection: 'row', paddingHorizontal: 16, paddingBottom: 12, alignItems: 'center', gap: 12 }}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{ paddingHorizontal: 12, paddingVertical: 6, backgroundColor: '#1E293B', borderRadius: 8 }}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>← Quay lại</Text>
        </TouchableOpacity>
        <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold', flex: 1 }} numberOfLines={1}>
          {movie.title}
        </Text>
      </View>

      <ScrollView
        ref={scrollViewRef}
        onScroll={(e) => setShowScrollTop(e.nativeEvent.contentOffset.y > 160)}
        scrollEventThrottle={16}
        contentContainerStyle={{ padding: 16, gap: 16 }}
      >
        <View style={{ flexDirection: isTabletOrLandscape ? 'row' : 'column', gap: 16 }}>
          <Image
            source={{ uri: movie.poster }}
            style={{
              width: isTabletOrLandscape ? 240 : '100%',
              height: isTabletOrLandscape ? 340 : 280,
              borderRadius: 12,
            }}
            resizeMode="cover"
          />

          <View style={{ flex: 1, gap: 8 }}>
            <Text style={{ color: 'white', fontSize: 24, fontWeight: 'bold' }}>{movie.title}</Text>
            <View style={{ flexDirection: 'row', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <Text style={{ backgroundColor: '#E11D48', color: 'white', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, fontWeight: 'bold' }}>
                {movie.ageLimit}
              </Text>
              <Text style={{ color: '#94A3B8' }}>🕒 {movie.duration} phút</Text>
              <Text style={{ color: '#FACC15', fontWeight: 'bold' }}>⭐ {movie.rating}/10</Text>
            </View>

            <Text style={{ color: '#38BDF8', fontWeight: '600' }}>Thể loại: {movie.genre}</Text>
            <Text style={{ color: '#CBD5E1', lineHeight: 22 }}>{movie.description}</Text>
          </View>
        </View>

        <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold', marginTop: 8 }}>🎟️ Chọn suất chiếu</Text>
        {movie.showtimes && movie.showtimes.length > 0 ? (
          movie.showtimes.map((st) => (
            <TouchableOpacity
              key={st.id}
              activeOpacity={0.85}
              onPress={() => handleSelectShowtime(st)}
              style={{ backgroundColor: '#111827', padding: 14, borderRadius: 12, borderWidth: 1, borderColor: '#1F2937' }}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                <View style={{ gap: 4 }}>
                  <Text style={{ color: 'white', fontWeight: 'bold' }}>📍 {st.cinemaName} - {st.room}</Text>
                  <Text style={{ color: '#94A3B8' }}>📅 {st.date} | Giờ chiếu: {st.time}</Text>
                </View>
                <View style={{ backgroundColor: '#E11D48', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 }}>
                  <Text style={{ color: 'white', fontWeight: 'bold' }}>{st.price.toLocaleString()}đ</Text>
                </View>
              </View>
            </TouchableOpacity>
          ))
        ) : (
          <Text style={{ color: '#94A3B8' }}>Phim chưa mở bán suất chiếu.</Text>
        )}
      </ScrollView>

      <ScrollToTopButton
        visible={showScrollTop}
        onPress={() => scrollViewRef.current?.scrollTo({ y: 0, animated: true })}
      />
    </View>
  );
}