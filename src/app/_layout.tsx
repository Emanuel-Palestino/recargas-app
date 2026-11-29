import { Colors } from '@/constants/theme';
import { useColorScheme } from 'react-native';
import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import { NativeTabs } from 'expo-router/native-tabs';
import { useRouter, useGlobalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';


export default function TabsLayout() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme === 'dark' ? 'dark' : 'light'];

  const router = useRouter();
  const { scheduled, wasManualTriggered } = useGlobalSearchParams<{ scheduled?: string; wasManualTriggered?: string }>();


  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <NativeTabs
        backgroundColor={colors.base200}
        indicatorColor={colors.primary}
        //iconColor={{ default: undefined, selected: '#ffffff' }}
        rippleColor="#87c563"
        //labelStyle={{ selected: { color: colors.baseContent } }}
        screenListeners={{
          tabPress: (e) => {
            const page = e.target?.split('-')[0]

            if (page === 'recharge') {
              if (wasManualTriggered === 'true') {
                router.setParams({ scheduled: scheduled, wasManualTriggered: undefined })
              } else {
                router.navigate('/recharge')
              }
            }
          },
        }}
      >
        <NativeTabs.Trigger name="recharge">
          <NativeTabs.Trigger.Label>Recargar</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon md={{default: 'paid', selected: 'paid'}} sf={{ default: 'dollarsign.circle', selected: 'dollarsign.circle.fill' }} />
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="reporting">
          <NativeTabs.Trigger.Label>Reportes</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon md={{default: 'docs', selected: 'docs'}} sf={{ default: 'doc.text', selected: 'doc.text.fill' }} />
        </NativeTabs.Trigger>

        <NativeTabs.Trigger name="extra">
          <NativeTabs.Trigger.Label>Más</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon md={{default: 'dashboard_2', selected: 'dashboard_2'}} sf={{ default: 'doc.text', selected: 'doc.text.fill' }} />
        </NativeTabs.Trigger>
      </NativeTabs>
    </ThemeProvider>
  );
}
