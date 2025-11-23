import React, { useEffect, useState } from 'react';
import { Text } from 'react-native';

export function HelloWave() {
  const [Animated, setAnimated] = useState<any>(null);

  useEffect(() => {
    let mounted = true;
    import('react-native-reanimated')
      .then((m) => {
        if (mounted) setAnimated(m.default ?? m);
      })
      .catch(() => {
        /* ignore */
      });
    return () => {
      mounted = false;
    };
  }, []);

  if (!Animated) {
    return <Text style={{ fontSize: 28, lineHeight: 32, marginTop: -6 }}>👋</Text>;
  }

  return (
    <Animated.Text
      style={{
        fontSize: 28,
        lineHeight: 32,
        marginTop: -6,
      }}>
      👋
    </Animated.Text>
  );
}
