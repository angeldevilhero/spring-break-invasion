import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '@/constants/colors';

interface CountdownTimerProps {
  targetDate: Date;
}

export default function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculate = () => {
      const distance = targetDate.getTime() - Date.now();
      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculate();
    const timer = setInterval(calculate, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  const units = [
    { value: timeLeft.days, label: 'Giorni' },
    { value: timeLeft.hours, label: 'Ore' },
    { value: timeLeft.minutes, label: 'Minuti' },
    { value: timeLeft.seconds, label: 'Secondi' },
  ];

  return (
    <View style={styles.container}>
      {units.map((unit, index) => (
        <React.Fragment key={unit.label}>
          <View style={styles.unitBox}>
            <Text style={styles.value}>{String(unit.value).padStart(2, '0')}</Text>
            <Text style={styles.label}>{unit.label}</Text>
          </View>
          {index < units.length - 1 && <Text style={styles.separator}>:</Text>}
        </React.Fragment>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.plum,
    borderRadius: 16,
    padding: 20,
    gap: 4,
  },
  unitBox: { alignItems: 'center', minWidth: 60 },
  value: {
    color: Colors.neonMagenta,
    fontSize: 32,
    fontWeight: '800',
    fontVariant: ['tabular-nums'],
  },
  label: { color: Colors.lavenderGrey, fontSize: 11, marginTop: 4 },
  separator: { color: Colors.neonMagenta, fontSize: 28, fontWeight: '800', marginBottom: 16 },
});
