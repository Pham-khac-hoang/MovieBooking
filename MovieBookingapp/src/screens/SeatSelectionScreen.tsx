import React, { useRef, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import ScrollToTopButton from '../components/ScrollToTopButton';
import { toggleSeat } from '../store/bookingSlice';
import { selectSeatsTotal } from '../store/cartSlice';
import { RootState } from '../store/store';

const ROWS = ['A', 'B', 'C', 'D', 'E'];
const COLS = [1, 2, 3, 4, 5, 6];

export default function SeatSelectionScreen({ navigation }: any) {
  const dispatch = useDispatch();
  const { movie, showtime, selectedSeats } = useSelector((state: RootState) => state.booking);
  const seatsTotal = useSelector(selectSeatsTotal);

const scrollViewRef = useRef<any>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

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
        <View style={{ flex: 1 }}>
          <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold' }} numberOfLines={1}>
            {movie.title}
          </Text>
          <Text style={{ color: '#94A3B8', fontSize: 12 }}>
            {showtime.cinemaName} • {showtime.time}
          </Text>
        </View>
      </View>

      <ScrollView
        ref={scrollViewRef}
        onScroll={(e) => setShowScrollTop(e.nativeEvent.contentOffset.y > 120)}
        scrollEventThrottle={16}
        contentContainerStyle={{ padding: 16, alignItems: 'center', gap: 14 }}
      >
        <View style={{ width: '90%', height: 8, backgroundColor: '#38BDF8', borderRadius: 999 }} />
        <Text style={{ color: '#94A3B8', fontSize: 12, marginBottom: 8 }}>MÀN HÌNH CHIẾU</Text>

        <View style={{ gap: 8 }}>
          {ROWS.map((row) => (
            <View key={row} style={{ flexDirection: 'row', gap: 8, justifyContent: 'center' }}>
              {COLS.map((col) => {
                const seatCode = `${row}${col}`;
                const isBooked = showtime.bookedSeats.includes(seatCode);
                const isSelected = selectedSeats.includes(seatCode);

                return (
                  <TouchableOpacity
                    key={seatCode}
                    disabled={isBooked}
                    onPress={() => dispatch(toggleSeat(seatCode))}
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 8,
                      justifyContent: 'center',
                      alignItems: 'center',
                      backgroundColor: isBooked ? '#334155' : isSelected ? '#E11D48' : '#1E293B',
                      borderWidth: 1,
                      borderColor: isSelected ? '#FDA4AF' : '#475569',
                    }}
                  >
                    <Text style={{ color: isBooked ? '#64748B' : 'white', fontSize: 12, fontWeight: 'bold' }}>
                      {seatCode}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          ))}
        </View>

        <View style={{ flexDirection: 'row', gap: 16, marginTop: 16 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <View style={{ width: 16, height: 16, backgroundColor: '#1E293B', borderRadius: 4 }} />
            <Text style={{ color: '#94A3B8', fontSize: 12 }}>Trống</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <View style={{ width: 16, height: 16, backgroundColor: '#E11D48', borderRadius: 4 }} />
            <Text style={{ color: '#94A3B8', fontSize: 12 }}>Đang chọn</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
            <View style={{ width: 16, height: 16, backgroundColor: '#334155', borderRadius: 4 }} />
            <Text style={{ color: '#94A3B8', fontSize: 12 }}>Đã đặt</Text>
          </View>
        </View>
      </ScrollView>

      <ScrollToTopButton
        visible={showScrollTop}
        bottom={92}
        onPress={() => scrollViewRef.current?.scrollTo({ y: 0, animated: true })}
      />

      <View style={{ backgroundColor: '#111827', borderTopWidth: 1, borderTopColor: '#1F2937', padding: 16, gap: 8 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Text style={{ color: '#94A3B8' }}>Ghế đã chọn ({selectedSeats.length}):</Text>
          <Text style={{ color: 'white', fontWeight: 'bold' }}>{selectedSeats.join(', ') || 'Chưa chọn'}</Text>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ color: '#F43F5E', fontSize: 18, fontWeight: 'bold' }}>{seatsTotal.toLocaleString()}đ</Text>
          <TouchableOpacity
            disabled={selectedSeats.length === 0}
            onPress={() => navigation.navigate('ComboCart')}
            style={{
              backgroundColor: '#E11D48',
              paddingHorizontal: 14,
              paddingVertical: 10,
              borderRadius: 10,
              opacity: selectedSeats.length === 0 ? 0.5 : 1,
            }}
          >
            <Text style={{ color: 'white', fontWeight: 'bold' }}>Tiếp tục chọn Bắp Nước</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}