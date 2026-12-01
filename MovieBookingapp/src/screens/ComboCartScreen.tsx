import React, { useRef, useState } from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import ScrollToTopButton from '../components/ScrollToTopButton';
import { COMBOS } from '../data/combos';
import { addCombo, decreaseComboQty, increaseComboQty, selectCheckoutSummary } from '../store/cartSlice';
import { RootState } from '../store/store';

export default function ComboCartScreen({ navigation }: any) {
  const dispatch = useDispatch();
  const cartCombos = useSelector((state: RootState) => state.cart.combos);
  const summary = useSelector(selectCheckoutSummary);

  const scrollViewRef = useRef<any>(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const getQty = (id: string) => cartCombos.find((c) => c.id === id)?.quantity ?? 0;

  return (
    <View style={{ flex: 1, backgroundColor: '#090D16', paddingTop: 36 }}>
      <View style={{ flexDirection: 'row', paddingHorizontal: 16, paddingBottom: 12, alignItems: 'center', gap: 12 }}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{ paddingHorizontal: 10, paddingVertical: 6, backgroundColor: '#1E293B', borderRadius: 8 }}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>←</Text>
        </TouchableOpacity>
        <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold' }}>🍿 Chọn Combo Bắp Nước</Text>
      </View>

      <ScrollView
        ref={scrollViewRef}
        onScroll={(e) => setShowScrollTop(e.nativeEvent.contentOffset.y > 140)}
        scrollEventThrottle={16}
        contentContainerStyle={{ padding: 16, gap: 12 }}
      >
        {COMBOS.map((combo) => {
          const qty = getQty(combo.id);
          return (
            <View
              key={combo.id}
              style={{
                backgroundColor: '#111827',
                padding: 16,
                borderRadius: 12,
                borderWidth: 1,
                borderColor: qty > 0 ? '#E11D48' : '#1F2937',
              }}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <View style={{ flex: 1, gap: 4 }}>
                  <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 15 }}>{combo.name}</Text>
                  <Text style={{ color: '#94A3B8', fontSize: 12 }}>{combo.description}</Text>
                  <Text style={{ color: '#F43F5E', fontWeight: 'bold' }}>{combo.price.toLocaleString()}đ</Text>
                </View>

                {qty === 0 ? (
                  <TouchableOpacity
                    onPress={() => dispatch(addCombo(combo))}
                    style={{ backgroundColor: '#E11D48', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 8 }}
                  >
                    <Text style={{ color: 'white', fontWeight: 'bold' }}>Thêm</Text>
                  </TouchableOpacity>
                ) : (
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
                    <TouchableOpacity
                      onPress={() => dispatch(decreaseComboQty(combo.id))}
                      style={{ paddingHorizontal: 10, paddingVertical: 4, backgroundColor: '#334155', borderRadius: 8 }}
                    >
                      <Text style={{ color: 'white', fontWeight: 'bold' }}>-</Text>
                    </TouchableOpacity>
                    <Text style={{ color: 'white', fontWeight: 'bold', width: 20, textAlign: 'center' }}>{qty}</Text>
                    <TouchableOpacity
                      onPress={() => dispatch(increaseComboQty(combo.id))}
                      style={{ paddingHorizontal: 10, paddingVertical: 4, backgroundColor: '#E11D48', borderRadius: 8 }}
                    >
                      <Text style={{ color: 'white', fontWeight: 'bold' }}>+</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </View>
            </View>
          );
        })}
      </ScrollView>

      <ScrollToTopButton
        visible={showScrollTop}
        bottom={92}
        onPress={() => scrollViewRef.current?.scrollTo({ y: 0, animated: true })}
      />

      <View style={{ backgroundColor: '#111827', borderTopWidth: 1, borderTopColor: '#1F2937', padding: 16, gap: 8 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <View>
            <Text style={{ color: '#94A3B8', fontSize: 12 }}>Tạm tính (Vé + Combo)</Text>
            <Text style={{ color: '#F43F5E', fontSize: 18, fontWeight: 'bold' }}>
              {summary.finalTotal.toLocaleString()}đ
            </Text>
          </View>
          <TouchableOpacity
            onPress={() => navigation.navigate('Checkout')}
            style={{ backgroundColor: '#E11D48', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10 }}
          >
            <Text style={{ color: 'white', fontWeight: 'bold' }}>Đến trang Thanh toán</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}