import { useMutation, useQueryClient } from '@tanstack/react-query';
import React, { useRef, useState } from 'react';
import { Alert, ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { axiosClient } from '../api/axiosClient';
import ScrollToTopButton from '../components/ScrollToTopButton';
import { resetBooking } from '../store/bookingSlice';
import { applyDiscountCode, clearCart, selectCheckoutSummary } from '../store/cartSlice';
import { RootState } from '../store/store';

export default function CheckoutScreen({ navigation }: any) {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const [promoInput, setPromoInput] = useState('');

 const scrollViewRef = useRef<any>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const user = useSelector((state: RootState) => state.auth.user);
  const { movie, showtime, selectedSeats } = useSelector((state: RootState) => state.booking);
  const combos = useSelector((state: RootState) => state.cart.combos);
  const summary = useSelector(selectCheckoutSummary);

  const bookTicketMutation = useMutation({
    mutationFn: async () => {
      if (!movie || !showtime) throw new Error('Thiếu thông tin đặt vé');

      const bookingPayload = {
        userEmail: user?.email ?? 'guest@cinebooking.vn',
        movieId: movie.id,
        movieTitle: movie.title,
        poster: movie.poster,
        cinemaName: showtime.cinemaName,
        date: showtime.date,
        time: showtime.time,
        seats: selectedSeats,
        combos,
        totalPrice: summary.finalTotal,
        status: 'CONFIRMED',
      };
      const bookingRes = await axiosClient.post('/bookings', bookingPayload);

      const updatedShowtimes = movie.showtimes.map((st) =>
        st.id === showtime.id
          ? { ...st, bookedSeats: Array.from(new Set([...st.bookedSeats, ...selectedSeats])) }
          : st
      );
      await axiosClient.put(`/movies/${movie.id}`, {
        ...movie,
        showtimes: updatedShowtimes,
      });

      return bookingRes.data;
    },
    onSuccess: (createdBooking) => {
      queryClient.invalidateQueries({ queryKey: ['movies'] });
      queryClient.invalidateQueries({ queryKey: ['bookings'] });

      dispatch(resetBooking());
      dispatch(clearCart());

      navigation.replace('Ticket', { booking: createdBooking });
    },
    onError: () => {
      Alert.alert('Lỗi', 'Thanh toán thất bại, vui lòng thử lại!');
    },
  });

  if (!movie || !showtime) return null;

  return (
    <View style={{ flex: 1, backgroundColor: '#090D16', paddingTop: 36 }}>
      <View style={{ flexDirection: 'row', paddingHorizontal: 16, paddingBottom: 12, alignItems: 'center', gap: 12 }}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{ paddingHorizontal: 10, paddingVertical: 6, backgroundColor: '#1E293B', borderRadius: 8 }}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>←</Text>
        </TouchableOpacity>
        <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold' }}>💳 Xác nhận & Thanh toán</Text>
      </View>

      <ScrollView
        ref={scrollViewRef}
        onScroll={(e) => setShowScrollTop(e.nativeEvent.contentOffset.y > 140)}
        scrollEventThrottle={16}
        contentContainerStyle={{ padding: 16, gap: 16 }}
      >
        <View style={{ backgroundColor: '#111827', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#1F2937', gap: 6 }}>
          <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 18 }}>{movie.title}</Text>
          <Text style={{ color: '#94A3B8' }}>{showtime.cinemaName} • {showtime.room}</Text>
          <Text style={{ color: '#94A3B8' }}>Suất: {showtime.time} - Ngày {showtime.date}</Text>
          <Text style={{ color: '#38BDF8', fontWeight: 'bold' }}>Ghế: {selectedSeats.join(', ')}</Text>
        </View>

        <View style={{ backgroundColor: '#111827', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#1F2937', gap: 8 }}>
          <Text style={{ color: 'white', fontWeight: 'bold' }}>Mã giảm giá (Thử: MOVIE10 hoặc VIP20)</Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <TextInput
              placeholder="Nhập mã..."
              placeholderTextColor="#64748B"
              value={promoInput}
              onChangeText={setPromoInput}
              autoCapitalize="characters"
              style={{ flex: 1, backgroundColor: '#090D16', color: 'white', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 8, borderWidth: 1, borderColor: '#26334D' }}
            />
            <TouchableOpacity
              onPress={() => dispatch(applyDiscountCode(promoInput))}
              style={{ backgroundColor: '#38BDF8', paddingHorizontal: 14, justifyContent: 'center', borderRadius: 8 }}
            >
              <Text style={{ color: '#090D16', fontWeight: 'bold' }}>Áp dụng</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={{ backgroundColor: '#111827', padding: 16, borderRadius: 12, borderWidth: 1, borderColor: '#1F2937', gap: 8 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ color: '#94A3B8' }}>Tiền vé ({selectedSeats.length} ghế)</Text>
            <Text style={{ color: 'white' }}>{summary.seatsTotal.toLocaleString()}đ</Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ color: '#94A3B8' }}>Combo bắp nước</Text>
            <Text style={{ color: 'white' }}>{summary.combosTotal.toLocaleString()}đ</Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ color: '#4ADE80' }}>Giảm giá</Text>
            <Text style={{ color: '#4ADE80' }}>-{summary.discountAmount.toLocaleString()}đ</Text>
          </View>
          <View style={{ height: 1, backgroundColor: '#334155', marginVertical: 4 }} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 18 }}>Tổng thanh toán</Text>
            <Text style={{ color: '#F43F5E', fontWeight: 'bold', fontSize: 18 }}>
              {summary.finalTotal.toLocaleString()}đ
            </Text>
          </View>
        </View>

        <TouchableOpacity
          disabled={bookTicketMutation.isPending}
          onPress={() => bookTicketMutation.mutate()}
          style={{ backgroundColor: '#E11D48', paddingVertical: 15, borderRadius: 12, alignItems: 'center' }}
        >
          <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 16 }}>
            {bookTicketMutation.isPending ? 'Đang xuất vé...' : 'Xác nhận đặt vé'}
          </Text>
        </TouchableOpacity>
      </ScrollView>

      <ScrollToTopButton
        visible={showScrollTop}
        onPress={() => scrollViewRef.current?.scrollTo({ y: 0, animated: true })}
      />
    </View>
  );
}