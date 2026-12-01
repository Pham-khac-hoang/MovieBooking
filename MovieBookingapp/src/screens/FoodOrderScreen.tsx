import { useMutation, useQueryClient } from '@tanstack/react-query';
import React, { useMemo, useRef, useState } from 'react';
import {
  Alert,
  FlatList,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { axiosClient } from '../api/axiosClient';
import ScrollToTopButton from '../components/ScrollToTopButton';
import { COMBOS } from '../data/combos';
import {
  addCombo,
  applyDiscountCode,
  clearCart,
  decreaseComboQty,
  increaseComboQty,
  selectCheckoutSummary,
} from '../store/cartSlice';
import { RootState } from '../store/store';

const CINEMAS = [
  'CGV Vincom Gò Vấp',
  'Lotte Cinema Gò Vấp',
  'BHD Star Bitexco',
  'Galaxy Nguyễn Du',
];

const CATEGORIES = ['Tất cả', 'Combo', 'Bắp rang', 'Nước uống'] as const;

export default function FoodOrderScreen({ navigation }: any) {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const { width } = useWindowDimensions();
  const isWide = width >= 768;
const scrollViewRef = useRef<any>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const user = useSelector((state: RootState) => state.auth.user);
  const { movie, selectedSeats } = useSelector((state: RootState) => state.booking);
  const cartCombos = useSelector((state: RootState) => state.cart.combos);
  const summary = useSelector(selectCheckoutSummary);

  const [selectedCinema, setSelectedCinema] = useState(CINEMAS[0]);
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>('Tất cả');
  const [promoInput, setPromoInput] = useState('');

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'Tất cả') return COMBOS;
    return COMBOS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const getQty = (id: string) => cartCombos.find((c) => c.id === id)?.quantity ?? 0;
  const totalItems = cartCombos.reduce((sum, item) => sum + item.quantity, 0);
  const foodPayable = Math.max(0, summary.combosTotal - summary.discountAmount);

  const orderFoodMutation = useMutation({
    mutationFn: async () => {
      if (cartCombos.length === 0) throw new Error('Giỏ đồ ăn đang trống');

      const today = new Date().toISOString().split('T')[0];
      const payload = {
        userEmail: user?.email ?? 'guest@cinebooking.vn',
        movieId: 'food_preorder',
        movieTitle: '🍿 Đặt Trước Bắp & Nước',
        poster: 'https://placehold.co/400x600/991B1B/FDE047.png?text=POPCORN+%26%0ADRINKS',
        cinemaName: selectedCinema,
        date: today,
        time: 'Nhận tại quầy Express',
        seats: ['Quầy Bắp Nước'],
        combos: cartCombos,
        totalPrice: foodPayable,
        status: 'CONFIRMED',
      };

      const res = await axiosClient.post('/bookings', payload);
      return res.data;
    },
    onSuccess: (createdOrder) => {
      queryClient.invalidateQueries({ queryKey: ['bookings'] });
      dispatch(clearCart());
      navigation.navigate('Ticket', { booking: createdOrder });
    },
    onError: () => {
      Alert.alert('Lỗi', 'Không thể tạo đơn bắp nước lúc này, vui lòng thử lại!');
    },
  });

  return (
    <View style={{ flex: 1, backgroundColor: '#090D16', alignItems: 'center' }}>
      <View style={{ flex: 1, width: '100%', maxWidth: 1120, paddingTop: 32 }}>
        <View style={{ paddingHorizontal: 16, marginBottom: 14 }}>
          <Text style={{ color: 'white', fontSize: 24, fontWeight: '800' }}>
            🍿 Đặt Trước Bắp & Nước
          </Text>
          <Text style={{ color: '#94A3B8', fontSize: 13, marginTop: 4 }}>
            Đặt trước online — Đưa mã QR tại quầy Express để nhận ngay không cần xếp hàng
          </Text>
        </View>

        {movie && selectedSeats.length > 0 && (
          <TouchableOpacity
            onPress={() => navigation.navigate('Checkout')}
            style={{
              marginHorizontal: 16,
              marginBottom: 12,
              backgroundColor: 'rgba(56, 189, 248, 0.14)',
              borderWidth: 1,
              borderColor: '#38BDF8',
              borderRadius: 12,
              padding: 12,
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Text style={{ color: '#BAE6FD', fontSize: 13, flex: 1 }}>
              🎟️ Bạn đang giữ {selectedSeats.length} ghế phim{' '}
              <Text style={{ fontWeight: 'bold' }}>{movie.title}</Text>
            </Text>
            <Text style={{ color: '#38BDF8', fontWeight: 'bold', fontSize: 13 }}>
              Thanh toán chung →
            </Text>
          </TouchableOpacity>
        )}

        <ScrollView
          ref={scrollViewRef}
          onScroll={(e) => setShowScrollTop(e.nativeEvent.contentOffset.y > 160)}
          scrollEventThrottle={16}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24, gap: 16 }}
        >
          <View style={{ gap: 8 }}>
            <Text style={{ color: '#CBD5E1', fontSize: 13, fontWeight: '700' }}>
              📍 Chọn rạp nhận đồ ăn
            </Text>
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={CINEMAS}
              keyExtractor={(item) => item}
              renderItem={({ item }) => {
                const active = selectedCinema === item;
                return (
                  <TouchableOpacity
                    onPress={() => setSelectedCinema(item)}
                    style={{
                      backgroundColor: active ? 'rgba(225, 29, 72, 0.2)' : '#111827',
                      borderWidth: 1,
                      borderColor: active ? '#E11D48' : '#1F2937',
                      paddingHorizontal: 14,
                      paddingVertical: 8,
                      borderRadius: 10,
                      marginRight: 8,
                    }}
                  >
                    <Text
                      style={{
                        color: active ? '#FDA4AF' : '#94A3B8',
                        fontWeight: active ? '700' : '500',
                        fontSize: 13,
                      }}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                );
              }}
            />
          </View>

          <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setSelectedCategory(cat)}
                  style={{
                    backgroundColor: active ? '#E11D48' : '#111827',
                    borderWidth: 1,
                    borderColor: active ? '#E11D48' : '#1F2937',
                    paddingHorizontal: 14,
                    paddingVertical: 7,
                    borderRadius: 999,
                  }}
                >
                  <Text style={{ color: active ? 'white' : '#CBD5E1', fontSize: 13, fontWeight: '600' }}>
                    {cat}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
            {filteredItems.map((item) => {
              const qty = getQty(item.id);
              return (
                <View
                  key={item.id}
                  style={{
                    width: isWide ? '49%' : '100%',
                    backgroundColor: '#111827',
                    borderRadius: 16,
                    padding: 14,
                    borderWidth: 1,
                    borderColor: qty > 0 ? '#E11D48' : '#1F2937',
                    flexDirection: 'row',
                    alignItems: 'center',
                    gap: 12,
                  }}
                >
                  <View
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 14,
                      backgroundColor: '#1E293B',
                      justifyContent: 'center',
                      alignItems: 'center',
                    }}
                  >
                    <Text style={{ fontSize: 28 }}>{item.icon ?? '🍿'}</Text>
                  </View>

                  <View style={{ flex: 1, gap: 4 }}>
                    <Text style={{ color: 'white', fontWeight: '700', fontSize: 15 }}>
                      {item.name}
                    </Text>
                    <Text style={{ color: '#94A3B8', fontSize: 12 }} numberOfLines={2}>
                      {item.description}
                    </Text>
                    <Text style={{ color: '#F43F5E', fontWeight: '800', fontSize: 14, marginTop: 2 }}>
                      {item.price.toLocaleString()}đ
                    </Text>
                  </View>

                  {qty === 0 ? (
                    <TouchableOpacity
                      onPress={() => dispatch(addCombo(item))}
                      style={{
                        backgroundColor: '#E11D48',
                        paddingHorizontal: 14,
                        paddingVertical: 8,
                        borderRadius: 10,
                      }}
                    >
                      <Text style={{ color: 'white', fontWeight: '700', fontSize: 13 }}>+ Thêm</Text>
                    </TouchableOpacity>
                  ) : (
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                      <TouchableOpacity
                        onPress={() => dispatch(decreaseComboQty(item.id))}
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: 8,
                          backgroundColor: '#1E293B',
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}
                      >
                        <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 16 }}>-</Text>
                      </TouchableOpacity>
                      <Text style={{ color: 'white', fontWeight: 'bold', minWidth: 18, textAlign: 'center' }}>
                        {qty}
                      </Text>
                      <TouchableOpacity
                        onPress={() => dispatch(increaseComboQty(item.id))}
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: 8,
                          backgroundColor: '#E11D48',
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}
                      >
                        <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 16 }}>+</Text>
                      </TouchableOpacity>
                    </View>
                  )}
                </View>
              );
            })}
          </View>

          {totalItems > 0 && (
            <View
              style={{
                backgroundColor: '#111827',
                padding: 14,
                borderRadius: 14,
                borderWidth: 1,
                borderColor: '#1F2937',
                gap: 8,
              }}
            >
              <Text style={{ color: '#CBD5E1', fontSize: 13, fontWeight: '600' }}>
                🎁 Mã ưu đãi bắp nước (Thử: MOVIE10 hoặc VIP20)
              </Text>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <TextInput
                  placeholder="Nhập mã giảm giá..."
                  placeholderTextColor="#64748B"
                  value={promoInput}
                  onChangeText={setPromoInput}
                  autoCapitalize="characters"
                  style={{
                    flex: 1,
                    backgroundColor: '#090D16',
                    color: 'white',
                    borderRadius: 10,
                    paddingHorizontal: 12,
                    paddingVertical: 9,
                    borderWidth: 1,
                    borderColor: '#26334D',
                  }}
                />
                <TouchableOpacity
                  onPress={() => dispatch(applyDiscountCode(promoInput))}
                  style={{
                    backgroundColor: '#38BDF8',
                    paddingHorizontal: 14,
                    justifyContent: 'center',
                    borderRadius: 10,
                  }}
                >
                  <Text style={{ color: '#090D16', fontWeight: '800', fontSize: 13 }}>Áp dụng</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}
        </ScrollView>

        <ScrollToTopButton
          visible={showScrollTop}
          bottom={92}
          onPress={() => scrollViewRef.current?.scrollTo({ y: 0, animated: true })}
        />

        <View
          style={{
            backgroundColor: '#111827',
            borderTopWidth: 1,
            borderTopColor: '#1F2937',
            paddingHorizontal: 16,
            paddingVertical: 14,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <View>
            <Text style={{ color: '#94A3B8', fontSize: 12 }}>
              Đã chọn {totalItems} phần • {selectedCinema}
            </Text>
            <Text style={{ color: '#F43F5E', fontSize: 20, fontWeight: '800', marginTop: 2 }}>
              {foodPayable.toLocaleString()}đ
            </Text>
          </View>

          <TouchableOpacity
            disabled={totalItems === 0 || orderFoodMutation.isPending}
            onPress={() => orderFoodMutation.mutate()}
            style={{
              backgroundColor: '#E11D48',
              paddingHorizontal: 18,
              paddingVertical: 12,
              borderRadius: 12,
              opacity: totalItems === 0 ? 0.45 : 1,
            }}
          >
            <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 14 }}>
              {orderFoodMutation.isPending ? 'Đang tạo mã...' : 'Đặt trước & Lấy QR'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}