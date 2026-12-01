import { useQuery } from '@tanstack/react-query';
import React, { useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { axiosClient } from '../api/axiosClient';
import ScrollToTopButton from '../components/ScrollToTopButton';
import { MovieItem, setBookingMovie } from '../store/bookingSlice';
import { RootState } from '../store/store';

export default function HomeScreen({ navigation }: any) {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const { width } = useWindowDimensions();

  const flatListRef = useRef<FlatList>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const containerWidth = Math.min(width, 1120);
  const horizontalPadding = 16;
  const gap = 16;
  const numColumns = containerWidth >= 900 ? 4 : containerWidth >= 600 ? 3 : 2;
  const cardWidth =
    (containerWidth - horizontalPadding * 2 - gap * (numColumns - 1)) / numColumns;

  const [tab, setTab] = useState<'now_showing' | 'coming_soon'>('now_showing');
  const [searchText, setSearchText] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('Tất cả');

  const { data: movies = [], isPending, isError, refetch } = useQuery<MovieItem[]>({
    queryKey: ['movies'],
    queryFn: async () => {
      const res = await axiosClient.get('/movies');
      return res.data;
    },
  });

  const genres = ['Tất cả', 'Hành động', 'Hoạt hình', 'Khoa học viễn tưởng', 'Phiêu lưu'];

  const filteredMovies = useMemo(() => {
    return movies.filter((m) => {
      const matchTab = m.status === tab;
      const matchSearch = m.title.toLowerCase().includes(searchText.toLowerCase());
      const matchGenre = selectedGenre === 'Tất cả' || m.genre === selectedGenre;
      return matchTab && matchSearch && matchGenre;
    });
  }, [movies, tab, searchText, selectedGenre]);

  const featuredMovie =
    searchText.trim() === '' && selectedGenre === 'Tất cả' && filteredMovies.length > 0
      ? filteredMovies[0]
      : null;

  const handleOpenDetail = (movie: MovieItem) => {
    dispatch(setBookingMovie(movie));
    navigation.navigate('MovieDetail', { movie });
  };

  const renderHeader = () => (
    <View style={{ gap: 16, marginBottom: 16 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <View>
          <Text style={{ color: '#94A3B8', fontSize: 13 }}>
            Xin chào, {user?.name ?? 'Khách'} 👋
          </Text>
          <Text style={{ color: 'white', fontSize: 24, fontWeight: '800', marginTop: 2 }}>
            Cine<Text style={{ color: '#F43F5E' }}>Booking</Text>
          </Text>
        </View>
        {!user && (
          <TouchableOpacity
            onPress={() => navigation.replace('Login')}
            style={{
              backgroundColor: 'rgba(225, 29, 72, 0.16)',
              borderWidth: 1,
              borderColor: '#E11D48',
              paddingHorizontal: 14,
              paddingVertical: 8,
              borderRadius: 999,
            }}
          >
            <Text style={{ color: '#FDA4AF', fontWeight: '700', fontSize: 13 }}>Đăng nhập</Text>
          </TouchableOpacity>
        )}
      </View>

      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: '#111827',
          borderWidth: 1,
          borderColor: '#1F2937',
          borderRadius: 14,
          paddingHorizontal: 14,
          paddingVertical: 4,
        }}
      >
        <Text style={{ fontSize: 16, marginRight: 8 }}>🔍</Text>
        <TextInput
          placeholder="Tìm phim đang chiếu, sắp chiếu..."
          placeholderTextColor="#64748B"
          value={searchText}
          onChangeText={setSearchText}
          style={{ flex: 1, color: 'white', paddingVertical: 10, fontSize: 14 }}
        />
        {searchText.length > 0 && (
          <TouchableOpacity onPress={() => setSearchText('')}>
            <Text style={{ color: '#94A3B8', fontSize: 14, paddingHorizontal: 6 }}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      <View
        style={{
          flexDirection: 'row',
          backgroundColor: '#111827',
          padding: 4,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: '#1F2937',
        }}
      >
        <TouchableOpacity
          onPress={() => setTab('now_showing')}
          style={{
            flex: 1,
            backgroundColor: tab === 'now_showing' ? '#E11D48' : 'transparent',
            paddingVertical: 10,
            borderRadius: 9,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: tab === 'now_showing' ? 'white' : '#94A3B8', fontWeight: '700' }}>
            🔥 Đang chiếu
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setTab('coming_soon')}
          style={{
            flex: 1,
            backgroundColor: tab === 'coming_soon' ? '#E11D48' : 'transparent',
            paddingVertical: 10,
            borderRadius: 9,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: tab === 'coming_soon' ? 'white' : '#94A3B8', fontWeight: '700' }}>
            🗓️ Sắp chiếu
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={genres}
        keyExtractor={(item) => item}
        renderItem={({ item }) => {
          const active = selectedGenre === item;
          return (
            <TouchableOpacity
              onPress={() => setSelectedGenre(item)}
              style={{
                backgroundColor: active ? '#F43F5E' : '#111827',
                borderWidth: 1,
                borderColor: active ? '#F43F5E' : '#1F2937',
                paddingHorizontal: 14,
                paddingVertical: 8,
                borderRadius: 999,
                marginRight: 8,
              }}
            >
              <Text style={{ color: active ? 'white' : '#CBD5E1', fontSize: 13, fontWeight: '600' }}>
                {item}
              </Text>
            </TouchableOpacity>
          );
        }}
      />

      {featuredMovie && (
        <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => handleOpenDetail(featuredMovie)}
          style={{
            backgroundColor: '#111827',
            borderRadius: 20,
            borderWidth: 1,
            borderColor: '#1F2937',
            overflow: 'hidden',
            flexDirection: containerWidth >= 600 ? 'row' : 'column',
          }}
        >
          <Image
            source={{ uri: featuredMovie.poster }}
            style={{
              width: containerWidth >= 600 ? 180 : '100%',
              height: containerWidth >= 600 ? 250 : 200,
            }}
            resizeMode="cover"
          />
          <View style={{ flex: 1, padding: 18, justifyContent: 'center', gap: 10 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
              <View style={{ backgroundColor: '#E11D48', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 }}>
                <Text style={{ color: 'white', fontSize: 11, fontWeight: '800' }}>PHIM NỔI BẬT</Text>
              </View>
              <Text style={{ color: '#FACC15', fontWeight: '700', fontSize: 13 }}>
                ⭐ {featuredMovie.rating}/10
              </Text>
              <Text style={{ color: '#94A3B8', fontSize: 13 }}>• {featuredMovie.duration} phút</Text>
            </View>

            <Text style={{ color: 'white', fontSize: 22, fontWeight: '800' }}>
              {featuredMovie.title}
            </Text>

            <Text style={{ color: '#94A3B8', fontSize: 14, lineHeight: 20 }} numberOfLines={2}>
              {featuredMovie.description}
            </Text>

            <View style={{ flexDirection: 'row', marginTop: 4 }}>
              <View
                style={{
                  backgroundColor: '#E11D48',
                  paddingHorizontal: 18,
                  paddingVertical: 10,
                  borderRadius: 10,
                }}
              >
                <Text style={{ color: 'white', fontWeight: '700', fontSize: 14 }}>🎟️ Đặt vé ngay</Text>
              </View>
            </View>
          </View>
        </TouchableOpacity>
      )}

      <Text style={{ color: 'white', fontSize: 18, fontWeight: '700', marginTop: 4 }}>
        Danh sách phim ({filteredMovies.length})
      </Text>
    </View>
  );

  return (
    <View style={{ flex: 1, backgroundColor: '#090D16', alignItems: 'center' }}>
      <View
        style={{
          flex: 1,
          width: '100%',
          maxWidth: 1120,
          paddingTop: 32,
          paddingHorizontal: horizontalPadding,
        }}
      >
        {isPending ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
            <ActivityIndicator size="large" color="#E11D48" />
          </View>
        ) : isError ? (
          <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', gap: 12 }}>
            <Text style={{ color: '#F87171', fontSize: 15 }}>Lỗi tải danh sách phim từ MockAPI</Text>
            <TouchableOpacity
              onPress={() => refetch()}
              style={{ backgroundColor: '#1E293B', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10 }}
            >
              <Text style={{ color: 'white', fontWeight: '600' }}>Thử lại</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            ref={flatListRef}
            key={numColumns}
            numColumns={numColumns}
            data={filteredMovies}
            keyExtractor={(item) => item.id}
            ListHeaderComponent={renderHeader}
            ListEmptyComponent={
              <Text style={{ color: '#94A3B8', textAlign: 'center', marginTop: 32 }}>
                Không tìm thấy phim phù hợp.
              </Text>
            }
            onScroll={(e) => setShowScrollTop(e.nativeEvent.contentOffset.y > 220)}
            scrollEventThrottle={16}
            columnWrapperStyle={{ gap }}
            contentContainerStyle={{ gap, paddingBottom: 32 }}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                activeOpacity={0.88}
                onPress={() => handleOpenDetail(item)}
                style={{
                  width: cardWidth,
                  backgroundColor: '#111827',
                  borderRadius: 16,
                  overflow: 'hidden',
                  borderWidth: 1,
                  borderColor: '#1F2937',
                }}
              >
                <View style={{ position: 'relative', width: '100%', aspectRatio: 2 / 3 }}>
                  <Image
                    source={{ uri: item.poster }}
                    style={{ width: '100%', height: '100%' }}
                    resizeMode="cover"
                  />

                  <View
                    style={{
                      position: 'absolute',
                      top: 10,
                      left: 10,
                      backgroundColor: 'rgba(225, 29, 72, 0.92)',
                      paddingHorizontal: 8,
                      paddingVertical: 3,
                      borderRadius: 6,
                    }}
                  >
                    <Text style={{ color: 'white', fontSize: 11, fontWeight: '800' }}>
                      {item.ageLimit}
                    </Text>
                  </View>

                  <View
                    style={{
                      position: 'absolute',
                      top: 10,
                      right: 10,
                      backgroundColor: 'rgba(9, 13, 22, 0.85)',
                      paddingHorizontal: 8,
                      paddingVertical: 3,
                      borderRadius: 6,
                      borderWidth: 1,
                      borderColor: 'rgba(250, 204, 21, 0.4)',
                    }}
                  >
                    <Text style={{ color: '#FACC15', fontSize: 11, fontWeight: '800' }}>
                      ⭐ {item.rating}
                    </Text>
                  </View>
                </View>

                <View style={{ padding: 12, gap: 4 }}>
                  <Text style={{ color: 'white', fontWeight: '700', fontSize: 15 }} numberOfLines={1}>
                    {item.title}
                  </Text>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Text style={{ color: '#94A3B8', fontSize: 12 }} numberOfLines={1}>
                      {item.genre}
                    </Text>
                    <Text style={{ color: '#64748B', fontSize: 12 }}>{item.duration}p</Text>
                  </View>
                </View>
              </TouchableOpacity>
            )}
          />
        )}

        <ScrollToTopButton
          visible={showScrollTop}
          onPress={() => flatListRef.current?.scrollToOffset({ offset: 0, animated: true })}
        />
      </View>
    </View>
  );
}