import { View, StyleSheet, type ViewProps } from 'react-native';
import { BlurView } from 'expo-blur';
import { colors } from '../theme';

interface GlassCardProps extends ViewProps {
  intensity?: number;
  dark?: boolean;
}

export default function GlassCard({ intensity = 12, dark = false, style, children, ...props }: GlassCardProps) {
  return (
    <View style={[styles.wrapper, dark && styles.darkWrapper, style]} {...props}>
      <BlurView intensity={intensity} tint={dark ? 'dark' : 'light'} style={StyleSheet.absoluteFill} />
      <View style={styles.content}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: colors.transparent.white4,
    borderWidth: 1,
    borderColor: colors.transparent.white8,
    overflow: 'hidden',
  },
  darkWrapper: {
    backgroundColor: colors.transparent.black70,
  },
  content: {
    position: 'relative',
    zIndex: 1,
  },
});
