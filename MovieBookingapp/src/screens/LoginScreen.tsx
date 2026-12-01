import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useDispatch } from 'react-redux';
import { loginSuccess, logoutUser } from '../store/authSlice';

export default function LoginScreen({ navigation }: any) {
  const dispatch = useDispatch();
  const [email, setEmail] = useState('hoang@iuh.edu.vn');
  const [password, setPassword] = useState('123456');

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Lỗi', 'Vui lòng nhập đầy đủ email và mật khẩu');
      return;
    }

    try {
      const savedRaw = await AsyncStorage.getItem('REGISTERED_USERS');
      const users = savedRaw ? JSON.parse(savedRaw) : [];
      const found = users.find((u: any) => u.email === email && u.password === password);

      const userInfo = found
        ? { name: found.name, email: found.email }
        : { name: email.split('@')[0], email };

      dispatch(loginSuccess(userInfo));
      navigation.replace('MainTabs');
    } catch {
      Alert.alert('Lỗi', 'Không thể đăng nhập lúc này');
    }
  };

  const handleSkipLogin = () => {
    dispatch(logoutUser());
    navigation.replace('MainTabs');
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#090D16', justifyContent: 'center', padding: 20 }}>
      {/* Nút Bỏ qua ở góc trên phải */}
      <TouchableOpacity
        onPress={handleSkipLogin}
        style={{
          position: 'absolute',
          top: 44,
          right: 20,
          paddingHorizontal: 14,
          paddingVertical: 8,
          borderRadius: 999,
          backgroundColor: '#161F30',
          borderWidth: 1,
          borderColor: '#26334D',
        }}
      >
        <Text style={{ color: '#CBD5E1', fontSize: 13, fontWeight: '600' }}>Bỏ qua →</Text>
      </TouchableOpacity>

      <View
        style={{
          maxWidth: 420,
          width: '100%',
          alignSelf: 'center',
          backgroundColor: '#111827',
          borderRadius: 24,
          padding: 28,
          borderWidth: 1,
          borderColor: '#1F2937',
          gap: 16,
        }}
      >
        <View style={{ alignItems: 'center', marginBottom: 4 }}>
          <View
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              backgroundColor: 'rgba(225, 29, 72, 0.15)',
              borderWidth: 1,
              borderColor: 'rgba(244, 63, 94, 0.35)',
              justifyContent: 'center',
              alignItems: 'center',
              marginBottom: 12,
            }}
          >
            <Text style={{ fontSize: 28 }}>🎬</Text>
          </View>
          <Text style={{ color: 'white', fontSize: 26, fontWeight: '800' }}>Chào mừng trở lại</Text>
          <Text style={{ color: '#94A3B8', fontSize: 14, marginTop: 4 }}>
            Đăng nhập để đặt vé nhanh và lưu lịch sử vé
          </Text>
        </View>

        <View style={{ gap: 6 }}>
          <Text style={{ color: '#CBD5E1', fontSize: 13, fontWeight: '600' }}>Email</Text>
          <TextInput
            placeholder="Nhập email của bạn..."
            placeholderTextColor="#64748B"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            style={{
              backgroundColor: '#0B1120',
              color: 'white',
              borderColor: '#26334D',
              borderWidth: 1,
              borderRadius: 12,
              paddingHorizontal: 14,
              paddingVertical: 13,
              fontSize: 15,
            }}
          />
        </View>

        <View style={{ gap: 6 }}>
          <Text style={{ color: '#CBD5E1', fontSize: 13, fontWeight: '600' }}>Mật khẩu</Text>
          <TextInput
            placeholder="Nhập mật khẩu..."
            placeholderTextColor="#64748B"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={{
              backgroundColor: '#0B1120',
              color: 'white',
              borderColor: '#26334D',
              borderWidth: 1,
              borderRadius: 12,
              paddingHorizontal: 14,
              paddingVertical: 13,
              fontSize: 15,
            }}
          />
        </View>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleLogin}
          style={{
            backgroundColor: '#E11D48',
            paddingVertical: 14,
            borderRadius: 12,
            alignItems: 'center',
            marginTop: 6,
          }}
        >
          <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 16 }}>Đăng nhập</Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={handleSkipLogin}
          style={{
            backgroundColor: '#1E293B',
            paddingVertical: 13,
            borderRadius: 12,
            alignItems: 'center',
            borderWidth: 1,
            borderColor: '#334155',
          }}
        >
          <Text style={{ color: '#E2E8F0', fontWeight: '600', fontSize: 14 }}>
            Vào xem phim ngay (Không cần đăng nhập)
          </Text>
        </TouchableOpacity>

        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 4 }}>
          <Text style={{ color: '#94A3B8', fontSize: 14 }}>Chưa có tài khoản?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={{ color: '#F43F5E', fontWeight: 'bold', fontSize: 14 }}>Đăng ký ngay</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}