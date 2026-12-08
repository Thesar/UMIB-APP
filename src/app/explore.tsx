import { Redirect } from 'expo-router';

// Keep old Explore links useful without exposing the Expo starter screen.
export default function ExploreScreen() {
  return <Redirect href="/studio" />;
}
