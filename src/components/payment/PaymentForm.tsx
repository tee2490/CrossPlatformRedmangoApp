import { View, Alert, StyleSheet } from "react-native";
import React, { useEffect, useState } from "react";
import { useStripe } from "@stripe/stripe-react-native";
import { FormButton } from "../../ui";
import { SafeAreaView } from "react-native-safe-area-context";

//ให้นำของเดิมมาจาก Stripe Dashboard ใช้สำหรับทดสอบเท่านั้น
const testClientSecret = "pi_3RsFsPLEJFIvBBF2240XqczZ"

export default function CheckoutScreen() {
  const { initPaymentSheet, presentPaymentSheet } = useStripe();
  const [loading, setLoading] = useState(false);

  const initializePaymentSheet = async () => {
    const { error } = await initPaymentSheet({
      merchantDisplayName: "Coms, Inc.",
      paymentIntentClientSecret: testClientSecret,
      allowsDelayedPaymentMethods: true,
      defaultBillingDetails: {
        name: "Teeradet",
      },
    });
    if (!error) {
      setLoading(true);
    }
    {
      setLoading(false);
    }
  };

  const openPaymentSheet = async () => {
    const { error } = await presentPaymentSheet();

    if (error) {
      Alert.alert(`Error code: ${error.code}`, error.message);
    } else {
      Alert.alert("Success", "Your order is confirmed!");
    }
  };

  useEffect(() => {
    initializePaymentSheet();
  }, []);

  return (
    <SafeAreaView style={{flex:1}}>
      <View style={{ marginTop: 10 }}></View>
      <FormButton
        title="Checkout"
        isValid={true}
        loading={loading}
        onPress={openPaymentSheet}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    //padding: 10,
  },
});