import React, { useEffect, useRef } from 'react';
import { Animated, Text, TouchableOpacity, View } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

export default function TicketScreen({ route, navigation }: any) {
  const { booking } = route.params;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: false,
    }).start();
  }, [fadeAnim]);

  return (
    <View style={{ flex: 1, backgroundColor: '#0F172A', justifyContent: 'center', padding: 20, gap: 16 }}>
      <Animated.View style={{ opacity: fadeAnim }}>
        <View style={{ backgroundColor: 'white', padding: 20, borderRadius: 20, alignItems: 'center', gap: 12 }}>
          <Text style={{ color: '#0F172A', fontWeight: 'bold', fontSize: 22, textAlign: 'center' }}>
            {booking.movieTitle}
          </Text>
          <Text style={{ color: '#475569' }}>{booking.cinemaName}</Text>

          <QRCode value={`TICKET-${booking.id}-${booking.seats.join(',')}`} size={160} />

          <Text style={{ color: '#64748B', fontSize: 12 }}>Mã vé: #{booking.id}</Text>
          <View style={{ height: 1, backgroundColor: '#E2E8F0', width: '100%' }} />

          <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ color: '#475569' }}>Ngày / Giờ:</Text>
            <Text style={{ color: '#0F172A', fontWeight: 'bold' }}>{booking.date} • {booking.time}</Text>
          </View>
          <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ color: '#475569' }}>Ghế:</Text>
            <Text style={{ color: '#E11D48', fontWeight: 'bold' }}>{booking.seats.join(', ')}</Text>
          </View>
          <View style={{ width: '100%', flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={{ color: '#475569' }}>Tổng tiền:</Text>
            <Text style={{ color: '#0F172A', fontWeight: 'bold' }}>{booking.totalPrice.toLocaleString()}đ</Text>
          </View>
        </View>
      </Animated.View>

      <TouchableOpacity
        onPress={() => navigation.navigate('MainTabs')}
        style={{ backgroundColor: '#E11D48', paddingVertical: 14, borderRadius: 12, alignItems: 'center' }}
      >
        <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 16 }}>Về Trang chủ</Text>
      </TouchableOpacity>
    </View>
  );
}