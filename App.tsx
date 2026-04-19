import { useEffect, useState } from "react";
import { View } from "react-native";
import Toast from "react-native-toast-message";
import "react-native-url-polyfill/auto";
import Account from "./src/components/Account";
import Auth from "./src/components/Auth";
import { supabase } from "./src/lib/supabase";

export default function App() {
  const [userId, setUserId] = useState<string | null>(null);
  const [email, setEmail] = useState<string | undefined>(undefined);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setUserId(session.user.id);
        setEmail(session.user.email);
      }
    });

    supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        setUserId(session.user.id);
        setEmail(session.user.email);
      } else {
        setUserId(null);
        setEmail(undefined);
      }
    });
  }, []);

  return (
    <>
      <View style={{ flex: 1 }}>
        {userId ? (
          <Account key={userId} userId={userId} email={email} />
        ) : (
          <Auth />
        )}
      </View>
      <Toast />
    </>
  );
}
