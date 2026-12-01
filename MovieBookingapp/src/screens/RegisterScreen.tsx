import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useState } from 'react';
import { Alert, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function RegisterScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !password.trim()) {
      Alert.alert('Thiếu thông tin', 'Vui lòng điền đầy đủ họ tên, email và mật khẩu');
      return;
    }
    const raw = await AsyncStorage.getItem('REGISTERED_USERS');
    const users = raw ? JSON.parse(raw) : [];
    users.push({ name, email, password });
    await AsyncStorage.setItem('REGISTERED_USERS', JSON.stringify(users));

    Alert.alert('Thành công', 'Tạo tài khoản thành công, vui lòng đăng nhập!');
    navigation.goBack();
  };

  const inputStyle = {
    backgroundColor: '#1E293B',
    color: 'white',
    borderColor: '#334155',
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#0F172A', justifyContent: 'center', padding: 24 }}>
      <View style={{ maxWidth: 420, width: '100%', alignSelf: 'center', gap: 14 }}>
        <Text style={{ color: 'white', fontSize: 28, fontWeight: 'bold' }}>Đăng ký tài khoản</Text>
        <Text style={{ color: '#94A3B8', fontSize: 14 }}>Tạo tài khoản để tích điểm và quản lý vé</Text>

        <TextInput placeholder="Họ và tên" placeholderTextColor="#64748B" value={name} onChangeText={setName} style={inputStyle} />
        <TextInput
          placeholder="Email"
          placeholderTextColor="#64748B"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          style={inputStyle}
        />
        <TextInput
          placeholder="Mật khẩu"
          placeholderTextColor="#64748B"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          style={inputStyle}
        />

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={handleRegister}
          style={{ backgroundColor: '#E11D48', paddingVertical: 14, borderRadius: 10, alignItems: 'center', marginTop: 4 }}
        >
          <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 16 }}>Đăng ký</Text>
        </TouchableOpacity>

        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 8 }}>
          <Text style={{ color: '#94A3B8' }}>Đã có tài khoản?</Text>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={{ color: '#F43F5E', fontWeight: 'bold' }}>Quay lại đăng nhập</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}