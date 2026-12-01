import React, { useEffect, useRef } from 'react';
import { Animated, Text, TouchableOpacity } from 'react-native';

interface ScrollToTopButtonProps {
  visible: boolean;
  onPress: () => void;
  bottom?: number;
}

export default function ScrollToTopButton({
  visible,
  onPress,
  bottom = 20,
}: ScrollToTopButtonProps) {
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: visible ? 1 : 0,
        duration: 200,
        useNativeDriver: false,
      }),
      Animated.spring(scale, {
        toValue: visible ? 1 : 0.8,
        friction: 6,
        useNativeDriver: false,
      }),
    ]).start();
  }, [opacity, scale, visible]);

  return (
    <Animated.View
      pointerEvents={visible ? 'auto' : 'none'}
      style={{
        position: 'absolute',
        right: 18,
        bottom,
        opacity,
        transform: [{ scale }],
        zIndex: 50,
      }}
    >
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={onPress}
        style={{
          width: 46,
          height: 46,
          borderRadius: 23,
          backgroundColor: '#E11D48',
          borderWidth: 1.5,
          borderColor: '#FDA4AF',
          justifyContent: 'center',
          alignItems: 'center',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.35,
          shadowRadius: 6,
          elevation: 8,
        }}
      >
        <Text style={{ color: 'white', fontSize: 20, fontWeight: '900', lineHeight: 22 }}>
          ↑
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}