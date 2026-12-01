import React, { useEffect, useRef } from 'react';
import { Animated, Text, View } from 'react-native';

export default function OnboardingScreen({ navigation }: any) {
  const scaleAnim = useRef(new Animated.Value(0.7)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 6,
        useNativeDriver: false,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: false,
      }),
      Animated.timing(progressAnim, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: false,
      }),
    ]).start();

    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 2000);

    return () => clearTimeout(timer);
  }, [fadeAnim, navigation, progressAnim, scaleAnim]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#090D16',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
      }}
    >
      <Animated.View
        style={{
          alignItems: 'center',
          opacity: fadeAnim,
          transform: [{ scale: scaleAnim }],
        }}
      >
        <View
          style={{
            width: 96,
            height: 96,
            borderRadius: 28,
            backgroundColor: '#E11D48',
            justifyContent: 'center',
            alignItems: 'center',
            shadowColor: '#E11D48',
            shadowOpacity: 0.45,
            shadowRadius: 20,
            elevation: 10,
            marginBottom: 20,
          }}
        >
          <Text style={{ fontSize: 46 }}>🎬</Text>
        </View>

        <Text style={{ color: 'white', fontSize: 34, fontWeight: '800', letterSpacing: 0.5 }}>
          Cine<Text style={{ color: '#F43F5E' }}>Booking</Text>
        </Text>

        <Text
          style={{
            color: '#94A3B8',
            fontSize: 14,
            marginTop: 8,
            textAlign: 'center',
          }}
        >
          Trải nghiệm đặt vé điện ảnh thông minh
        </Text>

        {/* Thanh tiến trình 2 giây */}
        <View
          style={{
            width: 180,
            height: 4,
            backgroundColor: '#1E293B',
            borderRadius: 999,
            overflow: 'hidden',
            marginTop: 28,
          }}
        >
          <Animated.View
            style={{
              height: '100%',
              width: progressWidth,
              backgroundColor: '#F43F5E',
              borderRadius: 999,
            }}
          />
        </View>
      </Animated.View>
    </View>
  );
}