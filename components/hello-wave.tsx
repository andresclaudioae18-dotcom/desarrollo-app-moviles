<<<<<<< HEAD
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

=======
import Animated from 'react-native-reanimated';

export function HelloWave() {
>>>>>>> 006c0b48daaf63cb9153b5a9a02192a880686672
  return (
    <Animated.Text
      style={{
        fontSize: 28,
        lineHeight: 32,
        marginTop: -6,
<<<<<<< HEAD
=======
        animationName: {
          '50%': { transform: [{ rotate: '25deg' }] },
        },
        animationIterationCount: 4,
        animationDuration: '300ms',
>>>>>>> 006c0b48daaf63cb9153b5a9a02192a880686672
      }}>
      👋
    </Animated.Text>
  );
}
