import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import React, { useRef, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { axiosClient } from '../api/axiosClient';
import ScrollToTopButton from '../components/ScrollToTopButton';
import { logoutUser } from '../store/authSlice';
import { RootState } from '../store/store';

export default function ProfileScreen({ navigation }: any) {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const user = useSelector((state: RootState) => state.auth.user);

  const flatListRef = useRef<FlatList>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const { data: bookings = [], isPending } = useQuery({
    queryKey: ['bookings', user?.email],
    queryFn: async () => {
      const res = await axiosClient.get('/bookings');
      return res.data.filter((b: any) => !user?.email || b.userEmail === user.email);
    },
  });

  const cancelBookingMutation = useMutation({
    mutationFn: async (id: string) => {
      await axiosClient.delete(`/bookings/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
      Alert.alert('Đã hủy vé', 'Vé đã được xóa khỏi lịch sử đặt vé.');
    },
  });

  const handleLogout = () => {
    dispatch(logoutUser());
    queryClient.clear();
    navigation.replace('Login');
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#090D16', alignItems: 'center' }}>
      <View style={{ flex: 1, width: '100%', maxWidth: 1120, paddingTop: 32, paddingHorizontal: 16, gap: 14 }}>
        <View
          style={{
            backgroundColor: '#111827',
            padding: 16,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: '#1F2937',
          }}
        >
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <View>
              <Text style={{ color: 'white', fontSize: 20, fontWeight: '800' }}>{user?.name ?? 'Khách'}</Text>
              <Text style={{ color: '#94A3B8', marginTop: 2 }}>{user?.email ?? 'Chưa đăng nhập'}</Text>
            </View>
            <TouchableOpacity
              onPress={handleLogout}
              style={{ backgroundColor: '#1E293B', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10 }}
            >
              <Text style={{ color: 'white', fontSize: 13, fontWeight: '600' }}>Thoát</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={{ color: 'white', fontSize: 18, fontWeight: '700' }}>
          🎟️ Vé & Đơn Bắp Nước của tôi ({bookings.length})
        </Text>

        {isPending ? (
          <ActivityIndicator color="#E11D48" />
        ) : (
          <FlatList
            ref={flatListRef}
            data={bookings}
            keyExtractor={(item: any) => item.id}
            onScroll={(e) => setShowScrollTop(e.nativeEvent.contentOffset.y > 160)}
            scrollEventThrottle={16}
            contentContainerStyle={{ gap: 12, paddingBottom: 24 }}
            ListEmptyComponent={<Text style={{ color: '#94A3B8' }}>Bạn chưa có vé hoặc đơn đặt nào.</Text>}
            renderItem={({ item }: any) => (
              <View
                style={{
                  backgroundColor: '#111827',
                  padding: 16,
                  borderRadius: 14,
                  borderWidth: 1,
                  borderColor: '#1F2937',
                  gap: 6,
                }}
              >
                <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 16 }}>{item.movieTitle}</Text>
                <Text style={{ color: '#94A3B8' }}>
                  {item.cinemaName} • {item.date} ({item.time})
                </Text>
                <Text style={{ color: '#38BDF8', fontWeight: '600' }}>
                  {item.seats?.join(', ')} • {item.totalPrice?.toLocaleString()}đ
                </Text>

                <View style={{ flexDirection: 'row', gap: 8, marginTop: 8 }}>
                  <TouchableOpacity
                    onPress={() => navigation.navigate('Ticket', { booking: item })}
                    style={{
                      flex: 1,
                      backgroundColor: '#38BDF8',
                      paddingVertical: 9,
                      borderRadius: 8,
                      alignItems: 'center',
                    }}
                  >
                    <Text style={{ color: '#090D16', fontWeight: '800', fontSize: 13 }}>Xem mã QR</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => cancelBookingMutation.mutate(item.id)}
                    style={{
                      backgroundColor: '#EF4444',
                      paddingHorizontal: 14,
                      paddingVertical: 9,
                      borderRadius: 8,
                      justifyContent: 'center',
                    }}
                  >
                    <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 13 }}>Hủy</Text>
                  </TouchableOpacity>
                </View>
              </View>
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